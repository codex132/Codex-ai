// netlify/functions/proxy.js
// Universal proxy for api.hcnsec.cn — handles JSON and binary (audio/image) responses

exports.handler = async (event) => {
  const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers: CORS, body: '' };
  }

  const path = event.queryStringParameters?.path || '/v1/chat/completions';
  const targetUrl = `https://api.hcnsec.cn${path}`;
  const authHeader = event.headers['authorization'] || event.headers['Authorization'] || '';
  const method = event.httpMethod;

  try {
    const fetchOpts = {
      method,
      headers: { 'Authorization': authHeader },
    };

    // For multipart (audio transcription) pass body as-is
    const contentType = event.headers['content-type'] || event.headers['Content-Type'] || '';
    if (contentType.includes('multipart/form-data')) {
      // Netlify decodes base64 bodies for binary content
      fetchOpts.body = event.isBase64Encoded
        ? Buffer.from(event.body, 'base64')
        : event.body;
      fetchOpts.headers['Content-Type'] = contentType;
    } else if (method !== 'GET' && event.body) {
      fetchOpts.body = event.body;
      fetchOpts.headers['Content-Type'] = 'application/json';
    }

    const upstream = await fetch(targetUrl, fetchOpts);
    const upContentType = upstream.headers.get('content-type') || 'application/json';

    // Binary response (audio, image bytes)
    if (upContentType.includes('audio/') || upContentType.includes('octet-stream')) {
      const buf = await upstream.arrayBuffer();
      return {
        statusCode: upstream.status,
        headers: { ...CORS, 'Content-Type': upContentType },
        body: Buffer.from(buf).toString('base64'),
        isBase64Encoded: true,
      };
    }

    const text = await upstream.text();
    return {
      statusCode: upstream.status,
      headers: { ...CORS, 'Content-Type': upContentType },
      body: text,
    };
  } catch (err) {
    return {
      statusCode: 502,
      headers: CORS,
      body: JSON.stringify({ error: { message: err.message } }),
    };
  }
};
        
