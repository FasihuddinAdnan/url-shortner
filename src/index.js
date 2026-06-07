import express from 'express';
import { nanoid } from 'nanoid';

const app = express();
app.use(express.json());

const urls = {};

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html>
<head>
  <title>URL Shortener</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', sans-serif;
      background: #0f0f0f;
      color: white;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    .card {
      background: #1a1a1a;
      padding: 40px;
      border-radius: 16px;
      width: 460px;
      box-shadow: 0 0 40px rgba(99,102,241,0.2);
    }
    h1 { font-size: 24px; margin-bottom: 8px; }
    p { color: #888; margin-bottom: 24px; font-size: 14px; }
    input {
      width: 100%;
      padding: 12px 16px;
      background: #2a2a2a;
      border: 1px solid #333;
      border-radius: 8px;
      color: white;
      font-size: 15px;
      margin-bottom: 12px;
    }
    button {
      width: 100%;
      padding: 12px;
      background: #6366f1;
      color: white;
      border: none;
      border-radius: 8px;
      font-size: 15px;
      cursor: pointer;
    }
    button:hover { background: #4f46e5; }
    #result {
      margin-top: 16px;
      padding: 12px;
      background: #2a2a2a;
      border-radius: 8px;
      display: none;
      word-break: break-all;
      font-size: 14px;
      color: #a5b4fc;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>⚡ URL Shortener</h1>
    <p>Paste a long URL and get a short one instantly</p>
    <input type="text" id="url" placeholder="https://example.com/very-long-url" />
    <button onclick="shorten()">Shorten URL</button>
    <div id="result"></div>
  </div>
  <script>
    async function shorten() {
      const url = document.getElementById('url').value;
      const res = await fetch('/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url })
      });
      const data = await res.json();
      const result = document.getElementById('result');
      result.style.display = 'block';
      result.innerHTML = '🔗 ' + data.short;
    }
  </script>
</body>
</html>
  `);
});

app.post('/shorten', (req, res) => {
  const { url } = req.body;
  const id = nanoid(6);
  urls[id] = url;
  res.json({ short: `http://localhost:3000/${id}` });
});


app.get('/:id', (req, res) => {
  const url = urls[req.params.id];
  if (url) {
    res.redirect(url);
  } else {
    res.status(404).json({ error: 'URL not found' });
  }
});


app.listen(3000, () => {
  console.log('Server running on port 3000');
});