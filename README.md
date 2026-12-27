# PRADEEP-KMT-123

A separate WhatsApp posting dashboard project.

## Dashboard sections
- **Manual:** shared photo library plus numbered Shayari/jokes TXT import and paste-in content.
- **AI:** planned AI-generated Shayari or jokes using the same photo library as Manual.
- **Content:** planned OCR of text already printed on photos; the original image remains unchanged and extracted text is used in the message caption.
- **Media:** planned photo/video posting.
- **API Manager:** planned multi-key/provider health checks and safe key storage.
- **Watermark:** one global text watermark appended at the bottom of captions in all modes. It is not burned into the image or video.
- **Pairing:** phone-number pairing-code screen using Baileys. Link only an account you own or are explicitly authorized to manage; the account owner must approve linking from their WhatsApp app.

## Current foundation
- Responsive dashboard with separate screens for the sections above.
- Independent Start/Stop preference switches for Manual, AI, Content, and Media.
- Server endpoints for health, settings, mode preferences, global watermark, WhatsApp pairing, status, and disconnect.
- TXT import preview in the browser.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Not complete yet
This is the initial dashboard and backend foundation, not a completed posting bot. Persistent photo/video uploads, shared media-library management, WhatsApp group discovery/selection, actual posting queues/workers, OCR, AI provider integration, encrypted API-key storage and verification, live quota/error monitoring, and cleanup after confirmed delivery still need implementation and testing. The mode switches currently save preferences only; they do not send posts yet.

Keep `.sessions/` and `.env` private. Never share pairing codes or session files.

> **Deployment warning:** Do not expose this starter server to the public internet yet. Dashboard authentication, authorization, request protection, secure session handling, and production secret management must be added and tested before hosting it publicly.
