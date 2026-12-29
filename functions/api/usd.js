// Cloudflare Pages Function: GET /api/usd
// Returns the Tehran free-market USD rate in toman from nerkhara.com.
export async function onRequestGet() {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'public, max-age=1800',
  };
  try {
    const res = await fetch('https://nerkhara.com/api/v1/latest/usd.json', {
      headers: { accept: 'application/json' },
      cf: { cacheTtl: 1800, cacheEverything: true },
    });
    if (!res.ok) throw new Error('upstream ' + res.status);
    const data = await res.json();
    const item = data && data.item ? data.item : null;
    if (!item || typeof item.price !== 'number') throw new Error('bad payload');
    return new Response(JSON.stringify({
      price: item.price,
      unit: item.unit || 'IRT',
      updated_utc: item.updated_utc || null,
      generated_utc: data.generated_utc || null,
      source: 'nerkhara.com',
    }), { headers });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'rate unavailable' }), { status: 502, headers });
  }
}
