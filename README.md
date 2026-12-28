# PRADEEP-KMT-123

A local WhatsApp posting dashboard built with Node.js, Express and Baileys.

## Features

- **Manual:** shared photo library with Shayari/jokes text queue.
- **AI:** photo-based caption generation using configured Gemini keys.
- **Content:** OCR extraction from uploaded photos and posting of extracted text.
- **Media:** photo and video posting queue.
- **Fun:** one photo paired with a queue of Shayari/jokes.
- **Auto Reply:** selected-group message filtering, AI replies, cooldowns and configurable reply percentage.
- **API Manager:** Gemini/OpenAI key verification and status display.
- **Groups:** separate posting and Auto Reply group selections.
- **Watermark and formatting:** saved caption watermark and Self Chat format commands.
- **WhatsApp:** phone-number pairing, connection status, health indicators and manual recovery after a connection closes.

## Requirements

- Node.js 20 or newer.
- FFmpeg available on PATH for photo conversion and WhatsApp image thumbnails. Set `FFMPEG_PATH` if FFmpeg is installed elsewhere.
- A WhatsApp account that you own or are explicitly authorized to manage.

## Run locally

```bash
npm install
npm start
```

Open `http://127.0.0.1:3000`.

## Checks

Run JavaScript syntax checks with:

```bash
npm run check
```

## Data and security notes

- The server binds to `127.0.0.1` and is intended for local use. Do not expose it directly to the public internet.
- Browser-originated cross-origin state-changing API requests are rejected. This is not a substitute for authentication if the app is ever moved behind a public network interface or reverse proxy.
- API keys are stored in the local settings file; protect the project directory and device account. Do not commit `.env`, `.sessions/`, session backups, or `data/*.json`.
- Keep pairing codes and session files private.
- Baileys is an unofficial WhatsApp Web integration. Connection stability and account enforcement are controlled by WhatsApp; no code can guarantee that an account will never be restricted.
- Outbound messages are serialized through a shared queue with a configured minimum pacing interval. This is a conservative local setting, not an official WhatsApp safe-send threshold.
