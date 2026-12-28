// Vercel funksiyasi: /api/ai. Mantiq platforma/server/ da, npm paketlari ham platforma/node_modules dan olinadi.
import handler from '../platforma/server/ai.js';

export default { fetch: handler };
