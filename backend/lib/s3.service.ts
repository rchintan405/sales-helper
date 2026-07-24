import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  endpoint: process.env.CONTABO_ENDPOINT!,
  region: process.env.CONTABO_REGION || 'eu2',
  credentials: {
    accessKeyId: process.env.CONTABO_ACCESS_KEY!,
    secretAccessKey: process.env.CONTABO_SECRET_KEY!,
  },
  forcePathStyle: true, // Needed for many S3-compatible providers
});

export class S3Service {
  /**
   * Uploads a file buffer to Contabo S3.
   * @param fileBuffer The file buffer to upload
   * @param originalFilename The original filename
   * @param mimeType The file mime type
   * @returns The public URL of the uploaded file
   */
  static async uploadFile(fileBuffer: Buffer, originalFilename: string, mimeType: string): Promise<string> {
    const bucketName = process.env.CONTABO_BUCKET_NAME!;
    
    // Generate a unique file name to avoid collisions
    const timestamp = Date.now();
    const cleanFilename = originalFilename.replace(/[^a-zA-Z0-9.-]/g, '_');
    const uniqueKey = `uploads/${timestamp}-${cleanFilename}`;

    const command = new PutObjectCommand({
      Bucket: bucketName,
      Key: uniqueKey,
      Body: fileBuffer,
      ContentType: mimeType,
    });

    try {
      await s3Client.send(command);
      
      // Contabo URL format: https://[region].contabostorage.com/[tenantID]:[bucketName]/[key]
      const endpoint = process.env.CONTABO_ENDPOINT!.replace(/\/$/, '');
      const tenantId = process.env.CONTABO_ACCESS_KEY!;
      const publicUrl = `${endpoint}/${tenantId}:${bucketName}/${uniqueKey}`;
      
      return publicUrl;
    } catch (error) {
      console.error('S3 upload error:', error);
      throw new Error('Failed to upload file to storage');
    }
  }
}
