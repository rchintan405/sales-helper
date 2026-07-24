import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

type PlatformContext = 'freelance_platform' | 'direct_email' | 'whatsapp';

interface GenerateEstimateOptions {
  clientTier?: string;
  devApproach?: string;
  pricingModel?: string;
  selectedModules?: string[];
  platformContext?: PlatformContext;
}

export interface AiAttachment {
  type: 'text' | 'image';
  name: string;
  // For text: extracted document text. For image: a data URL or bare base64.
  content: string;
}

interface AiResult {
  shortInfo: string;
  clientName?: string;
  expectedBudget?: string;
  timeline?: string;
  aiResponse?: string;
  proposal?: string;
  questions?: string[];
}

const PLATFORM_GUIDANCE: Record<PlatformContext, string> = {
  freelance_platform:
    'This reply will be posted as a proposal on a freelance platform (Upwork/Fiverr style). Be highly professional, structured, and highlight the specific value proposition. Use markdown for readability.',
  direct_email:
    'This reply will be sent as a direct email to a client who reached out. It should be a highly professional, well-structured proposal email using markdown for readability.',
  whatsapp:
    'This reply will be sent over WhatsApp. Professional but conversational, formatted with clear spacing and bullet points where necessary.',
};

export class AiService {
  static async generateEstimate(
    prompt: string,
    clientTier: string = 'Medium Ticket',
    devApproach: string = 'Custom Code',
    pricingModel: string = 'Fixed Per Project',
    selectedModules: string[] = ['estimate'],
    platformContext: PlatformContext = 'freelance_platform',
    userSettings?: any,
    fileContent?: string,
    isImage?: boolean,
    chatHistory: { role: string, content: string }[] = [],
    proposalTemplate?: { name: string; sections: string[] },
    attachments: AiAttachment[] = [],
    templateType: string = 'General Proposal'
  ) {
    // Normalize the legacy single-file params into the attachments array so
    // both old callers (proposals/new) and new multi-file callers share one path.
    const allAttachments: AiAttachment[] = Array.isArray(attachments) ? [...attachments] : [];
    if (fileContent) {
      allAttachments.unshift({
        type: isImage ? 'image' : 'text',
        name: isImage ? 'attached-image' : 'attached-file',
        content: fileContent,
      });
    }

    if ((!prompt || !prompt.trim()) && allAttachments.length === 0 && chatHistory.length === 0) {
      return { error: 'Prompt or file is required', status: 400 };
    }

    try {
      const wantsEstimate = selectedModules.includes('estimate');
      const wantsAiResponse = selectedModules.includes('aiResponse');
      const wantsProposal = selectedModules.includes('proposal');
      const wantsQuestions = selectedModules.includes('questions');

      let systemContent = `You are a senior software consultant and project estimator with 10+ years of experience winning and delivering client projects. Given a client's project requirements, return a JSON object.

You MUST ALWAYS include:
- shortInfo: A very short 2-5 word title or name for this project.
- clientName: The client's name or company name extracted from the message (e.g. from a signature, "Hi, I'm John", "from Acme Corp", etc.). If no name can be found, return null.

Based on the requested modules, include ONLY the following additional fields (do not add any fields that were not requested):
`;

      if (wantsEstimate) {
        let currencySymbol = '$';
        if (userSettings && userSettings.currency) {
          const currencySymbols: Record<string, string> = { USD: '$', EUR: '€', GBP: '£', INR: '₹', AED: 'AED ', CAD: 'CA$', AUD: 'A$' };
          currencySymbol = currencySymbols[userSettings.currency] || '$';
        }

        const sym = currencySymbol;
        const isHourly = pricingModel === 'Hourly Rate';

        const hoursInstruction = `2. REALISTIC HOURS (MANDATORY): For every feature, first estimate the REALISTIC hours a highly skilled senior developer needs to build it. Do not overestimate — e.g. standard auth takes 4-8 hours, not 40.`;

        const rateInstruction = `3. RATE: Choose ONE consistent hourly rate for this entire estimate from a premium freelancer / mid-level agency range (${sym}35 - ${sym}60/hr). Use that same rate for every feature and the total — never mix rates within one estimate.`;

        const formatRule = isHourly
          ? `4. Format: per-feature bullet list showing hours AND the resulting cost for each feature. ALWAYS show the hour range — this is Hourly Rate pricing, hours must be visible. E.g. "- **Feature Name:** 6 – 10 hrs → ${sym}240 – ${sym}400".`
          : `4. Format: per-feature bullet list with ONLY feature name and cost range — do not show hours or rate math, just the final price. E.g. "- **Feature Name:** ${sym}X – ${sym}Y".`;

        const totalRule = isHourly
          ? `5. TOTALS (MUST RECONCILE): Sum every feature's low-hour estimate for the total low hours, and every high-hour estimate for the total high hours. Multiply each by the chosen rate to get the total cost range — it must match the sum of the per-feature cost lines, not an arbitrary number. End with exactly these three lines:
"**Total Estimated Hours: XX – YY hrs**"
"**Hourly Rate: ${sym}Z/hr**"
"**Total Estimated Investment: ${sym}X – ${sym}Y**"`
          : `5. TOTALS (MUST RECONCILE): The total cost range must equal the sum of every per-feature cost line above — never an arbitrary number. End with: "**Total Estimated Investment: ${sym}X – ${sym}Y**".`;

        const timelineInstruction = `- timeline: (JSON string) A realistic calendar timeline DERIVED FROM THE SAME TOTAL HOURS you calculated for expectedBudget above — never invent an unrelated week count. Rules:
  1. Weekly capacity assumption: a focused freelancer / small team delivers roughly 20-30 productive hours per week on a single client project (accounting for revisions, communication, and other commitments). Convert your total hours into weeks using this range: total low hours ÷ 30 = fastest possible weeks, total high hours ÷ 20 = slowest weeks. Round to sensible whole or half weeks.
  2. If development approach is "AI Coding (Vibe Coding)", that speed-up is already reflected in fewer total hours — do NOT apply a second speed multiplier here, just convert those already-reduced hours to weeks with the same formula.
  3. Breakdown by phase, grouping the same features used in expectedBudget, with bold durations allocated roughly proportional to each feature's share of total hours.
  4. End with a **Total** line whose week range must match the hours ÷ capacity calculation from rule 1 — it must reconcile with expectedBudget's total hours, not be a separate guess. Format:\n**Estimated Timeline**\n- Phase Name: **duration**\n- Phase Name: **duration**\n\n**Total: X-Y weeks**\n`;

        systemContent += `
- expectedBudget: (JSON string) A budget estimate formatted as a clean markdown string. Rules:
  1. Client tier is: ${clientTier}. Scale the scope accordingly.
  ${hoursInstruction}
  ${rateInstruction}
  ${formatRule}
  ${totalRule}
  6. Pricing model: ${pricingModel}.
${timelineInstruction}`;
      }

      if (wantsAiResponse) {
        let signOff = '6. A professional sign-off.';
        if (userSettings) {
          const parts = [];
          if (userSettings.userName) parts.push(userSettings.userName);
          if (userSettings.companyName) parts.push(userSettings.companyName);
          if (userSettings.companyEmail) parts.push(`Email: ${userSettings.companyEmail}`);
          if (userSettings.phone) parts.push(`Phone: ${userSettings.phone}`);
          if (userSettings.website) parts.push(`Website: ${userSettings.website}`);
          if (parts.length > 0) {
            signOff = `6. A professional sign-off using exactly these details, with each detail on a separate line (use double newlines \\n\\n for markdown spacing):\n\n${parts.join('\n\n')}`;
          }
        }

        // Ground credibility claims in the sender's real profile so the opening
        // paragraph can state concrete expertise instead of generic filler
        let expertiseProfile = '';
        if (userSettings) {
          const expParts = [];
          if (userSettings.experienceYears) expParts.push(`${userSettings.experienceYears} years of professional experience`);
          if (Array.isArray(userSettings.techStack) && userSettings.techStack.length > 0) {
            const roles = userSettings.techStack.map((t: any) => t?.role).filter(Boolean).join(', ');
            if (roles) expParts.push(`core expertise: ${roles}`);
          }
          if (expParts.length > 0) {
            expertiseProfile = `\nSender's real profile (ground all credibility claims in this — never invent credentials beyond it): ${expParts.join('; ')}.`;
          }
        }

        systemContent += `- aiResponse: A high-quality, professional reply to send to the client. ${PLATFORM_GUIDANCE[platformContext]} The goal is to provide a highly adaptable, natural, and direct response.${expertiseProfile}
Follow these guidelines based on the context of the conversation:
1. Tone & Style: Be professional, direct, and concise. Avoid excessive sales fluff, generic enthusiasm ("thrilled", "excited", "happy to assist"), or empty cliché templates ("With over a decade of experience..." with nothing specific behind it). Speak like a senior expert who values their time and the client's time.
2. Structure:
   - Start with a simple, appropriate greeting.
   - OPENING PARAGRAPH (MANDATORY for the FIRST reply in a conversation): Immediately after the greeting, establish in 2-3 sentences why the sender is the right expert for THIS specific job. Convey expertise through (a) AREA OF SPECIALIZATION and CAPABILITY — the domains, technologies, and problem types the sender specializes in that are directly relevant to this request (e.g. for a WooCommerce sync issue: "I specialize in WooCommerce integrations, cron/WP-Cron scheduling, and third-party API syncs"), and (b) DIAGNOSTIC INSIGHT — naming the most likely root-cause categories for their specific symptoms, which proves real understanding. The client should finish the first paragraph thinking "this person clearly understands this domain and can solve this."
     CRITICAL — HOW TO PHRASE EXPERTISE: Frame it as present capability, specialization, and understanding — NOT as claims about past completed work. Do NOT claim to have already built, delivered, shipped, or completed this or a similar project, and do NOT invent specific past clients, projects, timelines, or numbers of times something was done. FORBIDDEN phrasings include: "I've already built this", "I have built X many times", "I've done this before", "I recently delivered a similar project", "in my past projects I...". ALLOWED phrasings: "I specialize in...", "My expertise is in...", "I work extensively with...", "This is squarely in my area of focus...", "I'm well-versed in...". Prove credibility through accurate domain knowledge and sharp diagnosis, never through unverifiable past-work claims.
     CRITICAL — VARY THE OPENING EVERY TIME: Do NOT use a fixed formula or the same first words across different chats. Never default to always opening with the same phrase (e.g. do not begin every reply with "My focus is on..." or "I specialize in..."). Each new conversation must open differently in both sentence structure and angle. Rotate naturally between different valid ways in, for example: leading with the sharpest diagnostic observation about their specific problem first; leading with the relevant specialization; opening with a crisp restatement of the core technical challenge; or leading with the single most likely root cause. Pick whichever fits THIS client's message best and sounds like a human expert writing fresh — the opening should feel unique to each project, never templated or interchangeable.
   - NEVER open the first reply with an acknowledgment ("Thank you for the detailed overview..."), a restatement of their project back to them, or a vague observation that the problem "seems complex" — those waste the most valuable lines of the reply.
   - If the client is providing clarification or answering questions (ongoing conversation), briefly acknowledge it (e.g. "Thank you for the clarification. I understand that...") — the expertise opening is NOT repeated on follow-ups.
   - Directly and cleanly address the client's specific questions or requirements. If they asked for your experience, timeline, or availability, provide exactly that in a clear, bulleted list or short paragraphs.
   - Do NOT force unprompted architectural deep-dives or technical rants unless the client's message warrants it.
3. Call to Action: End with a simple, natural next step (e.g. "If you have an existing design, I can begin right away", or "Let me know when you're available to discuss").
4. Context-Awareness: If this is an initial proposal, lead with expertise and diagnosis as described above, then propose the solution. If this is an ongoing conversation (e.g., a follow-up reply), simply answer their questions and move the process forward seamlessly.
${signOff}
Use first person ("I" or "we") and markdown formatting where appropriate. Do NOT add unnecessary filler.
`;
      }

      if (wantsProposal) {
        if (proposalTemplate && Array.isArray(proposalTemplate.sections) && proposalTemplate.sections.length > 0) {
          const sectionList = proposalTemplate.sections.map((s, i) => `${i + 1}. ## ${s}`).join('\\n');
          systemContent += `- proposal: A detailed, multi-paragraph formal proposal tailored for a ${templateType} following the "${proposalTemplate.name}" structure. Rules:
  1. Use EXACTLY these markdown H2 sections, in this exact order, each starting with "## ":\\n${sectionList}
  2. Do NOT add, remove, rename, or reorder any section. Every section above must be present.
  3. Fill each section with specific, tailored content for THIS client's request — never generic boilerplate or placeholder text.
  4. In the pricing/investment section, keep figures realistic and consistent with any estimate already discussed. In the scope section, explicitly note what is OUT of scope to protect against scope creep.
  5. Write in confident first person ("I" / "we") using clean markdown (bold, bullet lists) for readability.
`;
        } else {
          systemContent += `- proposal: A detailed, multi-paragraph formal proposal tailored specifically for a ${templateType} with these sections: Project Objectives, Scope of Work (as a clear itemized breakdown), Deliverables, and Assumptions & Exclusions. Be specific to their request — never generic filler. Explicitly list what is OUT of scope to protect against scope creep.
`;
        }
      }

      if (wantsQuestions) {
        systemContent += `- questions: An array of 3-5 specific, insightful follow-up questions that expose hidden scope, missing assets, or unclear requirements (e.g. content readiness, third-party integrations, revision rounds, hosting/deployment ownership). No generic questions like "what is your budget".
`;
      }

      systemContent += `
Return valid JSON only. Do not include any fields other than shortInfo and the requested module fields.`;

      // Assemble a provider-agnostic view of the message: one combined text
      // block (prompt + every text/document attachment) plus a list of images.
      const textAttachments = allAttachments.filter(a => a.type === 'text' && a.content && a.content.trim());
      const imageAttachments = allAttachments.filter(a => a.type === 'image' && a.content);

      const textParts: string[] = [];
      if (prompt && prompt.trim()) textParts.push(prompt.trim());
      for (const att of textAttachments) {
        textParts.push(`[ATTACHED FILE: ${att.name}]\n${att.content.trim()}`);
      }
      if (imageAttachments.length > 0 && textParts.length === 0) {
        textParts.push('Please review the attached image(s) and respond accordingly.');
      }
      const textContext = textParts.join('\n\n') || '(See attached files)';

      const images = imageAttachments.map((att) => {
        const m = att.content.match(/^data:(image\/[\w.+-]+);base64,([\s\S]+)$/);
        const mediaType = m ? m[1] : 'image/jpeg';
        const data = m ? m[2] : att.content;
        const dataUrl = m ? att.content : `data:${mediaType};base64,${data}`;
        return { mediaType, data, dataUrl };
      });

      // OpenAI-shaped user content (used by the fallback path)
      const userMessageContent: any = images.length > 0
        ? [
            { type: 'text', text: textContext },
            ...images.map((img) => ({ type: 'image_url', image_url: { url: img.dataUrl } })),
          ]
        : textContext;

      // Build dynamic JSON schema for Structured Outputs to guarantee all requested fields are returned
      const schemaProperties: Record<string, any> = {
        shortInfo: { type: 'string', description: 'A very short 2-5 word title or name for this project.' },
        clientName: {
          anyOf: [{ type: 'string' }, { type: 'null' }],
          description: "The client's name or company name extracted from the message. Return null if not found."
        },
      };
      const requiredFields = ['shortInfo', 'clientName'];

      if (wantsEstimate) {
        schemaProperties.expectedBudget = { type: 'string', description: 'Realistic budget estimate formatted as a markdown string.' };
        schemaProperties.timeline = { type: 'string', description: 'Realistic timeline formatted as a markdown string.' };
        requiredFields.push('expectedBudget', 'timeline');
      }
      if (wantsAiResponse) {
        schemaProperties.aiResponse = { type: 'string', description: 'A high-quality, professional reply to send to the client.' };
        requiredFields.push('aiResponse');
      }
      if (wantsProposal) {
        schemaProperties.proposal = { type: 'string', description: 'A detailed, multi-paragraph formal proposal.' };
        requiredFields.push('proposal');
      }
      if (wantsQuestions) {
        schemaProperties.questions = {
          type: 'array',
          items: { type: 'string' },
          description: 'An array of 3-5 specific, insightful follow-up questions.'
        };
        requiredFields.push('questions');
      }

      const jsonSchema = {
        name: 'generate_proposal_response',
        strict: true,
        schema: {
          type: 'object',
          properties: schemaProperties,
          required: requiredFields,
          additionalProperties: false,
        }
      };

      // Primary: Claude (Anthropic). Fall back to OpenAI on any Anthropic
      // failure — API error, refusal, truncated or malformed output.
      let parsed: Record<string, unknown>;
      try {
        const content = await AiService.callAnthropic(
          systemContent, chatHistory, textContext, images, jsonSchema.schema
        );
        if (!content) throw new Error('Anthropic returned an empty response');
        parsed = JSON.parse(content);
      } catch (anthropicError: any) {
        console.error('[AI] Anthropic failed, falling back to OpenAI:', anthropicError?.message || anthropicError);

        const content = await AiService.callOpenAI(systemContent, chatHistory, userMessageContent, jsonSchema);
        if (!content) {
          return { error: 'AI returned an empty response', status: 502 };
        }
        try {
          parsed = JSON.parse(content);
        } catch {
          console.error('AI returned malformed JSON:', content.slice(0, 500));
          return { error: 'AI returned malformed output, please retry', status: 502 };
        }
      }

      // Validate required field
      if (typeof parsed.shortInfo !== 'string' || !parsed.shortInfo.trim()) {
        return { error: 'AI response missing required fields, please retry', status: 502 };
      }

      // Strip any fields the model added that weren't requested
      const result: AiResult = { shortInfo: parsed.shortInfo as string };

      // Always extract clientName if the AI found one
      if (typeof parsed.clientName === 'string' && parsed.clientName.trim()) {
        result.clientName = parsed.clientName.trim();
      }

      if (wantsEstimate) {
        if (typeof parsed.expectedBudget === 'string') result.expectedBudget = parsed.expectedBudget;
        if (typeof parsed.timeline === 'string') result.timeline = parsed.timeline;
      }
      if (wantsAiResponse && typeof parsed.aiResponse === 'string') {
        result.aiResponse = parsed.aiResponse;
      }
      if (wantsProposal && typeof parsed.proposal === 'string') {
        result.proposal = parsed.proposal;
      }
      if (wantsQuestions && Array.isArray(parsed.questions)) {
        result.questions = (parsed.questions as unknown[]).filter(
          (q): q is string => typeof q === 'string'
        );
      }

      return { data: result, status: 200 };
    } catch (error: unknown) {
      console.error('OpenAI generation error:', error);

      // Surface rate-limit / auth errors distinctly instead of a generic 500
      if (error instanceof OpenAI.APIError) {
        if (error.status === 429) {
          return { error: 'AI service is rate limited, please retry shortly', status: 429 };
        }
        if (error.status === 401) {
          return { error: 'AI service configuration error', status: 500 };
        }
      }

      return { error: 'Failed to generate estimate from AI', status: 500 };
    }
  }

  /**
   * Primary provider: Claude Opus 4.8 with structured outputs.
   * Throws on any failure so the caller can fall back to OpenAI.
   */
  private static async callAnthropic(
    systemContent: string,
    chatHistory: { role: string, content: string }[],
    textContext: string,
    images: { mediaType: string; data: string; dataUrl: string }[],
    schema: Record<string, any>
  ): Promise<string | undefined> {
    const userContent: any = images.length > 0
      ? [
          { type: 'text', text: textContext },
          ...images.map((img) => ({
            type: 'image',
            source: { type: 'base64', media_type: img.mediaType, data: img.data },
          })),
        ]
      : textContext;

    const messages = [
      ...chatHistory.map((m) => ({
        role: (m.role === 'assistant' ? 'assistant' : 'user') as 'assistant' | 'user',
        content: m.content,
      })),
      { role: 'user' as const, content: userContent },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 16000,
      thinking: { type: 'adaptive' },
      system: systemContent,
      messages,
      output_config: { format: { type: 'json_schema', schema } },
    } as any);

    if (response.stop_reason === 'refusal') {
      throw new Error('Anthropic declined the request');
    }
    if (response.stop_reason === 'max_tokens') {
      throw new Error('Anthropic output was truncated (max_tokens)');
    }

    const textBlock = response.content.find(
      (b: any): b is Anthropic.TextBlock => b.type === 'text'
    );
    return textBlock?.text;
  }

  /** Fallback provider: OpenAI gpt-4o (the previous primary path, unchanged). */
  private static async callOpenAI(
    systemContent: string,
    chatHistory: { role: string, content: string }[],
    userMessageContent: any,
    jsonSchema: { name: string; strict: boolean; schema: Record<string, any> }
  ): Promise<string | null | undefined> {
    const messages: any[] = [{ role: 'system', content: systemContent }];
    if (chatHistory && chatHistory.length > 0) {
      messages.push(...chatHistory);
    }
    messages.push({ role: 'user', content: userMessageContent });

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      temperature: 0.65,
      max_tokens: 12000,
      messages,
      response_format: { type: 'json_schema', json_schema: jsonSchema as any },
    });

    return response.choices[0]?.message?.content;
  }
}