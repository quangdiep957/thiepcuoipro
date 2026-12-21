import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { env } from './env';
import { prisma } from './prisma';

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
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toBuffer();

  const folderPrefix =
    typeof folderOrWeddingId === 'string'
      ? folderOrWeddingId.replace(/^\/+|\/+$/g, '')
      : `weddings/${folderOrWeddingId}`;
  const assetId = `${crypto.randomUUID()}.webp`;
  const fileName = `${folderPrefix}/${assetId}`;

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

  // Persist compressed WebP in database so uploads NEVER vanish on Render ephemeral disk restarts
  const weddingIdNum = typeof folderOrWeddingId === 'number' && folderOrWeddingId > 0 ? folderOrWeddingId : null;
  try {
    await prisma.mediaAsset.create({
      data: {
        id: assetId,
        mimeType: 'image/webp',
        data: Uint8Array.from(optimizedBuffer),
        weddingId: weddingIdNum,
      },
    });
    const apiBase = resolveLocalApiBase(fallbackBaseUrl);
    return `${apiBase}/api/media/assets/${assetId}`;
  } catch (dbErr) {
    console.warn('[Storage] DB mediaAsset write failed, falling back to local disk:', dbErr);
  }

  // Local disk fallback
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
  const assetId = `music-${crypto.randomUUID()}${safeExt}`;
  const fileName = `weddings/${weddingId}/${assetId}`;
  const mimeType =
    safeExt === '.mp3'
      ? 'audio/mpeg'
      : safeExt === '.ogg'
      ? 'audio/ogg'
      : safeExt === '.wav'
      ? 'audio/wav'
      : 'audio/mp4';

  if (r2Client && isR2Configured) {
    await r2Client.send(
      new PutObjectCommand({
        Bucket: env.r2.bucketName,
        Key: fileName,
        Body: fileBuffer,
        ContentType: mimeType,
      })
    );
    const base = env.r2.publicDomain.replace(/\/$/, '');
    return `${base}/${fileName}`;
  }

  // Store smaller audio files (< 8MB) in DB for persistence on Render Free
  if (fileBuffer.length <= 8 * 1024 * 1024) {
    try {
      await prisma.mediaAsset.create({
        data: {
          id: assetId,
          mimeType,
          data: Uint8Array.from(fileBuffer),
          weddingId: weddingId > 0 ? weddingId : null,
        },
      });
      const apiBase = resolveLocalApiBase(fallbackBaseUrl);
      return `${apiBase}/api/media/assets/${assetId}`;
    } catch (dbErr) {
      console.warn('[Storage] DB audio write failed, falling back to local disk:', dbErr);
    }
  }

  const targetPath = path.join(LOCAL_UPLOADS_DIR, fileName);
  await fs.mkdir(path.dirname(targetPath), { recursive: true });
  await fs.writeFile(targetPath, fileBuffer);

  const apiBase = resolveLocalApiBase(fallbackBaseUrl);
  return `${apiBase}/uploads/${fileName}`;
}
