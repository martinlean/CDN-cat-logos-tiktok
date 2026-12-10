import { list } from '@vercel/blob';

// Lista os vídeos enviados (exige a senha no cabeçalho x-upload-password).
export async function GET(request) {
  if (request.headers.get('x-upload-password') !== process.env.UPLOAD_PASSWORD) {
    return Response.json({ error: 'Senha incorreta' }, { status: 401 });
  }
  const { blobs } = await list({ prefix: 'videos/', limit: 1000 });
  return Response.json(
    blobs.map((b) => ({ url: b.url, pathname: b.pathname, size: b.size, uploadedAt: b.uploadedAt }))
  );
}
