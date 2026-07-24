import { NextResponse } from 'next/server';
import { S3Service } from '@/backend/lib/s3.service';
import { verifyJWT } from '@/backend/lib/jwt';

async function getUserIdFromRequest(request: Request) {
  let userId = request.headers.get('x-user-id');
  if (userId) return userId;
  
  let token = null;
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  }
  
  if (!token) return null;
  
  try {
    const payload = await verifyJWT(token);
    if (!payload) return null;
    return payload.userId as string;
  } catch (error) {
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    
    // Upload to S3
    const publicUrl = await S3Service.uploadFile(buffer, file.name, file.type);
    
    // Extract the clean S3 key from the returned URL
    const uniqueKey = 'uploads/' + publicUrl.split('uploads/')[1];
    
    // Proxy URL for immediate display in the frontend
    const proxyUrl = `/api/logo?userId=${userId}&key=${encodeURIComponent(uniqueKey)}`;

    // Return both: the display URL and the raw key for the frontend to store in settings
    return NextResponse.json({ data: { url: proxyUrl, key: uniqueKey } }, { status: 200 });
  } catch (error) {
    console.error('Settings Upload POST error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
