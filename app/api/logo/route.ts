import { NextResponse } from 'next/server';
import { db } from '@/backend/db';
import { settings } from '@/backend/db/schema';
import { eq } from 'drizzle-orm';
import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  endpoint: process.env.CONTABO_ENDPOINT!,
  region: process.env.CONTABO_REGION || 'eu2',
  credentials: {
    accessKeyId: process.env.CONTABO_ACCESS_KEY!,
    secretAccessKey: process.env.CONTABO_SECRET_KEY!,
  },
  forcePathStyle: true,
});

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return new Response('Missing userId', { status: 400 });
    }

    // Extract and sanitize the key param
    let rawKey = searchParams.get('key');
    
    // If the key is itself a proxy URL (legacy/bug), extract the nested key
    if (rawKey && rawKey.includes('/api/logo')) {
      const innerUrl = new URL(rawKey, 'http://localhost');
      rawKey = innerUrl.searchParams.get('key');
    }
    // If the key contains 'uploads/', extract from that point forward
    if (rawKey && rawKey.includes('uploads/')) {
      rawKey = 'uploads/' + rawKey.split('uploads/')[1];
    }
    
    let key: string | null = rawKey && rawKey.startsWith('uploads/') ? rawKey : null;

    if (!key) {
      // Fall back to looking up the key from the database
      const userSettings = await db.query.settings.findFirst({
        where: eq(settings.userId, userId),
      });

      if (!userSettings || !userSettings.logoUrl) {
        return new Response('Logo not found', { status: 404 });
      }

      let dbKey = userSettings.logoUrl;
      // If stored value is a legacy proxy URL, extract the key
      if (dbKey.includes('key=')) {
        const keyParam = dbKey.split('key=')[1]?.split('&')[0];
        if (keyParam) dbKey = decodeURIComponent(keyParam);
      }
      if (dbKey.includes('uploads/')) {
        dbKey = 'uploads/' + dbKey.split('uploads/')[1];
      }
      key = dbKey;
    }

    if (!key || !key.startsWith('uploads/')) {
      return new Response('Invalid key', { status: 400 });
    }

    // Fetch the file from Contabo S3 using the authenticated client
    const bucketName = process.env.CONTABO_BUCKET_NAME!;
    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: key,
    });

    const s3Response = await s3Client.send(command);
    const bodyContents = await s3Response.Body?.transformToByteArray();
    
    if (!bodyContents) {
      return new Response('Empty file', { status: 404 });
    }

    return new Response(Buffer.from(bodyContents), {
      headers: {
        'Content-Type': s3Response.ContentType || 'image/png',
        'Cache-Control': 'public, max-age=31536000', // Cache for a year
      },
    });
  } catch (error: any) {
    console.error('Logo proxy error:', error);
    return new Response('Internal server error', { status: 500 });
  }
}
