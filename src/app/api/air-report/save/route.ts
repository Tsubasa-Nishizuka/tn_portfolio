import { NextRequest, NextResponse } from 'next/server';
import { authenticate } from '@/lib/auth';
import { putJson, buildUserReportKey } from '@/lib/storage';
import { randomUUID } from 'crypto';

interface SaveRequestBody { reportId?: string; editorState: unknown; }

export async function POST(req: NextRequest) {
  const user = authenticate(req);
  if (!user) return NextResponse.json({ ok: false, error: 'UNAUTHORIZED' }, { status: 401 });
  let body: SaveRequestBody | null = null;
  try { body = await req.json(); } catch {}
  if (!body || !body.editorState) return NextResponse.json({ ok:false, error: 'INVALID_BODY' }, { status:400 });
  const reportId = body.reportId || randomUUID();
  const key = buildUserReportKey(user.userId, reportId);
  const payload = { version:1, userId: user.userId, reportId, updatedAt: new Date().toISOString(), editorState: body.editorState };
  try {
    await putJson(key, payload);
    return NextResponse.json({ ok:true, reportId, key });
  } catch (e) {
    console.error('[air-report/save]', e);
    return NextResponse.json({ ok:false, error: 'STORE_FAILED' }, { status:500 });
  }
}
