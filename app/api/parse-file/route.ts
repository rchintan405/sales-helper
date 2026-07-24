import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Polyfill for OpenAI SDK on Node 18
if (typeof globalThis.File === 'undefined') {
  Object.defineProperty(globalThis, 'File', {
    value: require('buffer').File,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}

export const runtime = 'nodejs';
export const maxDuration = 60; // Allow up to 60 seconds for OpenAI processing on Vercel

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'text/markdown',
  'text/csv'
]);

export async function POST(request: Request) {
  let tempFilePath: string | null = null;
  let openaiFileId: string | null = null;
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File too large. Maximum size is 10 MB.' },
        { status: 413 }
      );
    }

    const mimeType = file.type || 'application/octet-stream';

    // Fast path for images: return a base64 data URL for the vision model.
    if (mimeType.startsWith('image/')) {
      const arrayBuffer = await file.arrayBuffer();
      const base64 = Buffer.from(arrayBuffer).toString('base64');
      return NextResponse.json({
        isImage: true,
        dataUrl: `data:${mimeType};base64,${base64}`,
        mimeType,
        fileName: file.name,
      });
    }

    // Fast path for plain text
    if (mimeType.startsWith('text/')) {
      const text = await file.text();
      return NextResponse.json({ text: text.trim(), isImage: false, mimeType, fileName: file.name });
    }

    if (!ALLOWED_MIME_TYPES.has(mimeType)) {
      return NextResponse.json(
        { error: 'Unsupported file type. Only PDF and Word documents are allowed.' },
        { status: 415 }
      );
    }

    const fileName = file.name || 'uploaded-file';

    // 1. Write the file to a temporary location
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    // Vercel allows writing to /tmp
    const tempDir = os.tmpdir();
    tempFilePath = path.join(tempDir, `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9.-]/g, '_')}`);
    fs.writeFileSync(tempFilePath, buffer);

    // 2. Upload file to OpenAI
    const openaiFile = await openai.files.create({
      file: fs.createReadStream(tempFilePath),
      purpose: 'assistants',
    });
    openaiFileId = openaiFile.id;

    // 3. Create Assistant
    const assistant = await openai.beta.assistants.create({
      model: "gpt-4o-mini",
      instructions: "You are a data extraction assistant. The user will provide a document. Extract all readable text from it accurately and return ONLY the raw text. Do not add any conversational filler, headers, or Markdown formatting around the text.",
      tools: [{ type: "file_search" }],
    });

    // 4. Create a thread
    const thread = await openai.beta.threads.create({
      messages: [
        {
          role: "user",
          content: "Please extract all text from the attached file.",
          attachments: [{ file_id: openaiFileId, tools: [{ type: "file_search" }] }]
        }
      ]
    });
    // 5. Create a run
    const run = await openai.beta.threads.runs.create(thread.id, {
      assistant_id: assistant.id,
    });
    
    fs.writeFileSync('/tmp/err.log', `[DEBUG] thread.id=${thread.id} | run.id=${run.id}`);

    // 6. Poll for completion
    let runStatus = await openai.beta.threads.runs.retrieve(run.id, { thread_id: thread.id });
    const startTime = Date.now();
    
    while (runStatus.status !== 'completed') {
      if (['failed', 'cancelled', 'expired'].includes(runStatus.status)) {
        throw new Error(`OpenAI run failed with status: ${runStatus.status}`);
      }
      if (Date.now() - startTime > 50000) { // Safety timeout (50s)
        throw new Error("OpenAI processing timed out.");
      }
      await new Promise(resolve => setTimeout(resolve, 1000));
      runStatus = await openai.beta.threads.runs.retrieve(run.id, { thread_id: thread.id });
    }

    // 7. Retrieve messages
    const messages = await openai.beta.threads.messages.list(thread.id);
    
    // 8. Cleanup OpenAI Thread, File, and Assistant (don't block on this)
    Promise.allSettled([
      openai.beta.threads.delete(thread.id),
      openai.files.delete(openaiFileId),
      openai.beta.assistants.delete(assistant.id)
    ]).catch(console.error);
    
    // Find the latest assistant message
    const assistantMessage = messages.data.find(m => m.role === 'assistant');
    if (!assistantMessage || assistantMessage.content[0].type !== 'text') {
      throw new Error("Failed to extract text from file.");
    }

    let extractedText = assistantMessage.content[0].text.value;
    
    // Remove citation annotations (e.g. 【4:0†source】)
    extractedText = extractedText.replace(/【.*?】/g, '');

    return NextResponse.json({ 
      text: extractedText.trim(), 
      isImage: false, 
      mimeType, 
      fileName 
    });

  } catch (error) {
    console.error('OpenAI file parse error:', error);
    fs.appendFileSync('/tmp/err.log', '\n[ERROR] ' + (error instanceof Error ? error.stack || error.message : String(error)));
    
    // Cleanup on error
    const openaiForCleanup = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    if (openaiFileId) {
      openaiForCleanup.files.delete(openaiFileId).catch(console.error);
    }
    // Note: We don't have assistant variable in scope here, but that's okay, 
    // files are the main storage cost.

    const errorMessage = error instanceof Error ? error.message : 'Unknown parsing error occurred.';
    return NextResponse.json(
      { error: `Failed to parse the uploaded file. Please try again. (Detail: ${errorMessage})` },
      { status: 500 }
    );
  } finally {
    // Cleanup temp file
    if (tempFilePath && fs.existsSync(tempFilePath)) {
      try {
        fs.unlinkSync(tempFilePath);
      } catch (e) {
        console.error('Failed to delete temp file:', e);
      }
    }
  }
}
