/**
 * Cloudflare R2 Storage Helper
 * 
 * Cloudflare R2 is an S3-compatible object storage service with zero egress fees.
 */

const R2_PUBLIC_URL = process.env.NEXT_PUBLIC_R2_PUBLIC_URL || '';
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || 'bsm-assets';
const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID || '';

export function isR2Configured(): boolean {
  return Boolean(process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY && R2_ACCOUNT_ID);
}

/**
 * Returns the public URL for an asset hosted on Cloudflare R2 or custom CDN
 * Example: getR2AssetUrl('hero-1.jpg') -> 'https://cdn.bsmengg.com/hero-1.jpg'
 */
export function getR2AssetUrl(path: string): string {
  if (!path) return '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  const cleanPath = path.replace(/^\/+/, '');

  if (R2_PUBLIC_URL) {
    const base = R2_PUBLIC_URL.replace(/\/+$/, '');
    return `${base}/${cleanPath}`;
  }

  // Local fallback
  return `/${cleanPath}`;
}

export interface R2UploadResult {
  url: string;
  key: string;
  bucket: string;
}

/**
 * Generates upload target information for frontend direct upload or server upload
 */
export function getR2UploadEndpoint(fileName: string): { uploadUrl: string; publicUrl: string; key: string } {
  const timestamp = Date.now();
  const sanitized = fileName.replace(/[^a-zA-Z0-9.-]/g, '_');
  const key = `uploads/${timestamp}-${sanitized}`;

  const publicUrl = getR2AssetUrl(key);
  const uploadUrl = `/api/upload?key=${encodeURIComponent(key)}`;

  return { uploadUrl, publicUrl, key };
}
