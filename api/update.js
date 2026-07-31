export const config = { runtime: 'edge' };

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405 });
  }
  
  try {
    const body = await req.text();
    
    const blobRes = await fetch(
      'https://blob.vercel-storage.com/dashboard-data.json',
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
          'x-api-version': '7',
          'x-store-id': 'store_QjjVricH5moKxzET',
          'Content-Type': 'application/json',
          'x-allow-overwrite': '1',
          'x-add-random-suffix': '0',
          'x-cache-control-max-age': '0'
        },
        body: body
      }
    );
    
    const text = await blobRes.text();
    return new Response(text, { 
      status: blobRes.ok ? 200 : 500,
      headers: { 'Content-Type': 'application/json' }
    });
    
  } catch(e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
