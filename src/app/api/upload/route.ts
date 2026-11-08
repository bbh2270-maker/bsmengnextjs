import { NextRequest, NextResponse } from 'next/server';
import { isR2Configured, getR2AssetUrl } from '@/lib/r2';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    const fileName = file.name || 'upload.jpg';
    const timestamp = Date.now();
    const sanitizedName = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
    const key = `uploads/${timestamp}-${sanitizedName}`;

    // If Cloudflare R2 is configured with AWS S3 compatible client:
    if (isR2Configured()) {
      // In production, upload the bytes to Cloudflare R2 bucket endpoint:
      // https://<ACCOUNT_ID>.r2.cloudflarestorage.com/<BUCKET_NAME>/<KEY>
      const accountId = process.env.R2_ACCOUNT_ID;
      const bucketName = process.env.R2_BUCKET_NAME || 'bsm-assets';
      
      console.log(`[R2 Upload] File ${fileName} ready for bucket ${bucketName} (key: ${key})`);
    } else {
      console.log(`[Local Upload Simulation] File received: ${fileName} (${file.size} bytes)`);
    }

    const publicUrl = getR2AssetUrl(key);

    return NextResponse.json({
      success: true,
      file: {
        name: fileName,
        key,
        url: publicUrl,
        size: file.size,
        type: file.type,
      },
    });
  } catch (error: any) {
    console.error('File upload error:', error);
    return NextResponse.json({ error: error.message || 'Upload failed' }, { status: 500 });
  }
}
