import { S3Client, PutObjectCommand, GetObjectCommand, ListObjectsV2Command } from '@aws-sdk/client-s3';
import { env } from 'process';

// 環境変数: STORAGE_ENDPOINT (R2/Wasabi等), STORAGE_REGION, STORAGE_ACCESS_KEY, STORAGE_SECRET_KEY, STORAGE_BUCKET

const endpoint = env.STORAGE_ENDPOINT || undefined; // 例: https://<accountid>.r2.cloudflarestorage.com
const region = env.STORAGE_REGION || 'auto';
const accessKeyId = env.STORAGE_ACCESS_KEY || '';
const secretAccessKey = env.STORAGE_SECRET_KEY || '';
const bucket = env.STORAGE_BUCKET || '';

if (!bucket) {
  console.warn('[storage] STORAGE_BUCKET 未設定');
}

let s3Client: S3Client | null = null;

function getClient() {
  if (!s3Client) {
    s3Client = new S3Client({
      region,
      endpoint,
      forcePathStyle: !!endpoint, // R2/Wasabi 等互換サービス向け
      credentials: accessKeyId && secretAccessKey ? { accessKeyId, secretAccessKey } : undefined,
    });
  }
  return s3Client;
}

export interface SaveObjectOptions {
  contentType?: string;
  cacheControl?: string;
}

export async function putJson(key: string, data: unknown, opts: SaveObjectOptions = {}) {
  const Body = Buffer.from(JSON.stringify(data));
  const client = getClient();
  await client.send(new PutObjectCommand({
    Bucket: bucket,
    Key: key,
    Body,
    ContentType: opts.contentType || 'application/json; charset=utf-8',
    CacheControl: opts.cacheControl,
  }));
  return { key };
}

export async function getJson<T = any>(key: string): Promise<T | null> {
  const client = getClient();
  const res = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  if (!res.Body) return null;
  const chunks: Uint8Array[] = [];
  // @ts-ignore (sdk stream types)
  for await (const chunk of res.Body) { chunks.push(chunk); }
  const text = Buffer.concat(chunks).toString('utf-8');
  try { return JSON.parse(text) as T; } catch { return null; }
}

export interface ListedObject { key: string; lastModified?: string; size?: number; }

export async function listPrefix(prefix: string, limit = 100): Promise<ListedObject[]> {
  const client = getClient();
  const out: ListedObject[] = [];
  let ContinuationToken: string | undefined = undefined;
  while (out.length < limit) {
    const res = await client.send(new ListObjectsV2Command({ Bucket: bucket, Prefix: prefix, ContinuationToken }));
    (res.Contents || []).forEach(obj => {
      if (obj.Key) out.push({ key: obj.Key, lastModified: obj.LastModified?.toISOString(), size: obj.Size });
    });
    if (!res.IsTruncated || !res.NextContinuationToken) break;
    ContinuationToken = res.NextContinuationToken;
  }
  return out.slice(0, limit);
}

export function buildUserReportKey(userId: number, reportId: string) {
  return `air-reports/users/${userId}/${reportId}.json`;
}

export function buildUserReportListPrefix(userId: number) {
  return `air-reports/users/${userId}/`;
}
