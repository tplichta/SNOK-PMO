require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.ANTHROPIC_API_KEY;

if (!API_KEY || API_KEY.includes('WPISZ-SWOJ')) {
  console.error('❌ Brak klucza API! Skopiuj .env.example jako .env i wpisz klucz.');
  process.exit(1);
}

app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

// Proxy endpoint — ukrywa klucz API przed użytkownikami
app.post('/api/claude', async (req, res) => {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(req.body)
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (err) {
    res.status(500).json({ error: { message: 'Błąd serwera: ' + err.message } });
  }
});

// Wszystkie inne ścieżki → aplikacja frontendowa
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✅ SNOK PMO Assistant działa na http://localhost:${PORT}`);
  console.log(`   Klucz API: ${API_KEY.slice(0, 12)}...${API_KEY.slice(-4)}`);
});
