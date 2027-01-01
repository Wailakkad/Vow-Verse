import { createApp } from '../server/app.ts';

// Vercel runs every /api request through this single Express function.
// Static assets and SPA routes are served by Vercel's CDN (see vercel.json).
const app = createApp({ serveStatic: false });

export default app;
