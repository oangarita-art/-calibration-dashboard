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
          'x-cache-control-max-age': '0'
        },
        body: body
      }
    );
    
    const result = await blobRes.json();
    return new Response(JSON.stringify(result), { status: blobRes.ok ? 200 : 500 });
    
  } catch(e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
}
