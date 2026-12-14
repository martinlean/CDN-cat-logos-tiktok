import { del, head } from '@vercel/blob';

// Apaga vídeos do CDN (exige a senha no cabeçalho x-upload-password).
// Corpo: { "urls": ["https://....public.blob.vercel-storage.com/videos/..."] }
// Só aceita arquivos da pasta videos/ deste armazenamento.
export async function POST(request) {
  if (request.headers.get('x-upload-password') !== process.env.UPLOAD_PASSWORD) {
    return Response.json({ error: 'Senha incorreta' }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const urls = [].concat(body.urls || body.url || []).filter((u) => typeof u === 'string');
  if (!urls.length) return Response.json({ error: 'Informe o link do vídeo' }, { status: 400 });
  if (urls.length > 100) return Response.json({ error: 'No máximo 100 por vez' }, { status: 400 });

  const ok = [], fail = [];
  for (const u of urls) {
    let p;
    try { p = new URL(u); } catch { fail.push({ url: u, error: 'link inválido' }); continue; }
    if (!p.hostname.endsWith('.public.blob.vercel-storage.com') || !p.pathname.startsWith('/videos/')) {
      fail.push({ url: u, error: 'não é um vídeo deste CDN' }); continue;
    }
    try {
      await head(u); // confirma que o arquivo é deste armazenamento
      await del(u);
      ok.push(u);
    } catch (e) {
      fail.push({ url: u, error: /not found|does not exist/i.test(e.message) ? 'não encontrado' : e.message });
    }
  }
  return Response.json({ deleted: ok, failed: fail }, { status: fail.length && !ok.length ? 400 : 200 });
}
