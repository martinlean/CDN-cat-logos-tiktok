import { handleUpload } from '@vercel/blob/client';

// Autoriza o navegador a enviar o vídeo direto para o Blob (sem limite de 4,5 MB).
// Só libera quem mandar a senha correta (UPLOAD_PASSWORD).
export async function POST(request) {
  const body = await request.json();
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname, clientPayload) => {
        const { password } = JSON.parse(clientPayload || '{}');
        if (!process.env.UPLOAD_PASSWORD || password !== process.env.UPLOAD_PASSWORD) {
          throw new Error('Senha incorreta');
        }
        return {
          allowedContentTypes: ['video/*'],
          maximumSizeInBytes: 5 * 1024 * 1024 * 1024, // 5 GB
          addRandomSuffix: true,
          cacheControlMaxAge: 60 * 60 * 24 * 365, // 1 ano de cache no CDN
        };
      },
      onUploadCompleted: async () => {},
    });
    return Response.json(result);
  } catch (err) {
    return Response.json({ error: err.message }, { status: 400 });
  }
}
