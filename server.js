const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();

app.use(cors());

// Инвентарь CS2
app.get('/inventory/:steamid', async (req, res) => {
  try {
    const url = `https://steamcommunity.com/inventory/${req.params.steamid}/730/2?l=english&count=100`;
    const r = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
    });
    if (!r.ok) throw new Error(`Steam вернул ${r.status}`);
    const data = await r.json();
    res.json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});

// Цена предмета
app.get('/price', async (req, res) => {
  try {
    const name = req.query.name;
    const url = `https://steamcommunity.com/market/priceoverview/?appid=730&currency=1&market_hash_name=${encodeURIComponent(name)}`;
    const r = await fetch(url);
    const data = await r.json();
    res.json(data);
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});
// Резолв ника в Steam ID64
app.get('/resolve/:vanity', async (req, res) => {
  try {
    const url = `https://api.steampowered.com/ISteamUser/ResolveVanityURL/v1/?key=&vanityurl=${req.params.vanity}`;
    const r = await fetch(url);
    const data = await r.json();
    if (data.response && data.response.steamid) {
      res.json({ steamid: data.response.steamid });
    } else {
      res.status(404).json({ error: 'Not found' });
    }
  } catch(e) {
    res.status(500).json({ error: e.message });
  }
});
app.listen(process.env.PORT || 3000, () => console.log('CS2 Proxy running'));
