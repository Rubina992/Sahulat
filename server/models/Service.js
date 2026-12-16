Get-Content .\server\server.js | Select-Object -Skip 40 -First 18const allowedOrigins = [
  process.env.CLIENT_URL,
  'https://sahulat-flax-eight.vercel.app',
  'http://localhost:3000',
  'http://127.0.0.1:3000'
].filter(Boolean);