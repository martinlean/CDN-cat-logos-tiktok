# CDN de Vídeos

Vídeos públicos entregues por CDN, usando **Vercel Blob** (store `cdn-videos`, região São Paulo `gru1`).

## Como funciona
- O vídeo fica guardado no Vercel Blob, que já vem com CDN global.
- Cada vídeo ganha uma URL pública e fixa, por exemplo
  `https://<id>.public.blob.vercel-storage.com/videos/meu-video-AbC123.mp4`.
- Qualquer pessoa abre o link, sem login. O link funciona em `<video src="...">`, em players e para avançar no vídeo (range requests).
- Os arquivos ficam em cache no CDN por 1 ano.

## Enviar vídeos
### Pela página
Abra o site do projeto, digite a senha de envio (variável `UPLOAD_PASSWORD` na Vercel), escolha o vídeo e clique em **Enviar**. O vídeo vai direto do navegador para o Blob, em partes. Aceita até 5 GB.

### Pelo terminal
```bash
npm install
BLOB_READ_WRITE_TOKEN=... node scripts/upload.mjs caminho/do/video.mp4
```
O token fica em Vercel → Storage → cdn-videos → `.env.local`.

## Arquivos
- `public/index.html`: página de envio e listagem
- `api/upload.js`: autoriza o envio direto para o Blob (exige a senha)
- `api/list.js`: lista os vídeos enviados (exige a senha)
- `api/delete.js`: apaga vídeos (exige a senha; só aceita arquivos da pasta `videos/` deste CDN). Na página, botão **Apagar** em cada vídeo, com confirmação.
- `scripts/upload.mjs`: envio pelo terminal

## Usar num site
```html
<video src="URL_DO_VIDEO" controls playsinline preload="metadata"></video>
```

## Custos (Vercel Blob)
Você paga por armazenamento e por transferência de dados. Vídeos muito assistidos geram bastante transferência; acompanhe em Vercel → Usage.
