import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { env } from './env';

const isR2Configured = Boolean(
  env.r2.accountId &&
    env.r2.accessKeyId &&
    env.r2.secretAccessKey &&
    env.r2.bucketName &&
    env.r2.publicDomain
);

const r2Client = isR2Configured
  ? new S3Client({
      region: 'auto',
      endpoint: `https://${env.r2.accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: env.r2.accessKeyId,
        secretAccessKey: env.r2.secretAccessKey,
      },
    })
  : null;

export const LOCAL_UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');

function resolveLocalApiBase(fallbackBaseUrl?: string): string {
  const configured = (process.env.API_PUBLIC_URL || '').trim();
  if (configured) return configured.replace(/\/$/, '');
  if (fallbackBaseUrl) return fallbackBaseUrl.replace(/\/$/, '');
  return env.apiPublicUrl.replace(/\/$/, '');
}

export async function uploadWeddingImage(
  fileBuffer: Buffer,
  folderOrWeddingId: number | string,
  fallbackBaseUrl?: string
): Promise<string> {
  const optimizedBuffer = await sharp(fileBuffer)
    .rotate() // Keep EXIF orientation from mobile cameras (iPhone/Android)
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  const folderPrefix =
    typeof folderOrWeddingId === 'string'
      ? folderOrWeddingId.replace(/^\/+|\/+$/g, '')
      : `weddings/${folderOrWeddingId}`;
  const fileName = `${folderPrefix}/${crypto.randomUUID()}.webp`;

  if (r2Client && isR2Configured) {
    await r2Client.send(
      new PutObjectCommand({
        Bucket: env.r2.bucketName,
        Key: fileName,
        Body: optimizedBuffer,
        ContentType: 'image/webp',
      })
    );
    const base = env.r2.publicDomain.replace(/\/$/, '');
    return `${base}/${fileName}`;
  }

  // Local disk fallback for zero-config local development
  const targetPath = path.join(LOCAL_UPLOADS_DIR, fileName);
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, optimizedBuffer);

  const apiBase = resolveLocalApiBase(fallbackBaseUrl);
  return `${apiBase}/uploads/${fileName}`;
}

export async function uploadWeddingAudio(
  fileBuffer: Buffer,
  weddingId: number,
  originalName: string,
  fallbackBaseUrl?: string
): Promise<string> {
  const ext = path.extname(originalName).toLowerCase() || '.mp3';
  const safeExt = ['.mp3', '.m4a', '.ogg', '.wav'].includes(ext) ? ext : '.mp3';
  const fileName = `weddings/${weddingId}/music-${crypto.randomUUID()}${safeExt}`;

  if (r2Client && isR2Configured) {
    await r2Client.send(
      new PutObjectCommand({
        Bucket: env.r2.bucketName,
        Key: fileName,
        Body: fileBuffer,
        ContentType: safeExt === '.mp3' ? 'audio/mpeg' : 'audio/mp4',
      })
    );
    const base = env.r2.publicDomain.replace(/\/$/, '');
    return `${base}/${fileName}`;
  }

  const targetPath = path.join(LOCAL_UPLOADS_DIR, fileName);
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, fileBuffer);

  const apiBase = resolveLocalApiBase(fallbackBaseUrl);
  return `${apiBase}/uploads/${fileName}`;
}
