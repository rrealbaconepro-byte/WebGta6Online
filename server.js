const express = require('express');
const path = require('path');
const { Readable } = require('stream');

const app = express();
const PORT = process.env.PORT || 3000; // Render sets PORT for you

// Videos passed through your own server (fixes hotlink blocking)
const VIDEOS = {
  gameplay: 'https://video.twimg.com/amplify_video/2126423955741331456/vid/avc1/640x336/ASl5w1lS1Kp3B_0T.mp4',
  preview: 'https://video.twimg.com/amplify_video/2126283528971169792/vid/avc1/1280x720/tDdx-rXw_NpbuWyc.mp4'
};

app.get('/video/:name', async (req, res) => {
  const url = VIDEOS[req.params.name];
  if (!url) return res.sendStatus(404);
  try {
    const headers = {};
    if (req.headers.range) headers.Range = req.headers.range; // lets the player seek
    const upstream = await fetch(url, { headers });
    res.status(upstream.status);
    for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges']) {
      const v = upstream.headers.get(h);
      if (v) res.setHeader(h, v);
    }
    res.setHeader('Cache-Control', 'public, max-age=3600');
    const stream = Readable.fromWeb(upstream.body);
    stream.on('error', () => res.end());
    req.on('close', () => stream.destroy());
    stream.pipe(res);
  } catch (err) {
    res.sendStatus(502);
  }
});

// The website
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`GTA 6 Online site running on port ${PORT}`);
});
