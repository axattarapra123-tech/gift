const fs = require('fs');
const path = require('path');
const http = require('http');

// Statically read files so Vercel bundles them into serverless lambda
const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'));
let pamperHtml = indexHtml;
try {
  pamperHtml = fs.readFileSync(path.join(__dirname, 'pamper-hub.html'));
} catch (e) {
  pamperHtml = indexHtml;
}

let princessHtml = indexHtml;
try {
  princessHtml = fs.readFileSync(path.join(__dirname, 'princess.html'));
} catch (e) {
  princessHtml = indexHtml;
}

let tuchahiyeHtml = indexHtml;
try {
  tuchahiyeHtml = fs.readFileSync(path.join(__dirname, 'tuchahiye.html'));
} catch (e) {
  tuchahiyeHtml = indexHtml;
}

let sorryHtml = indexHtml;
try {
  sorryHtml = fs.readFileSync(path.join(__dirname, 'sorry.html'));
} catch (e) {
  sorryHtml = indexHtml;
}

let mosaicHtml = indexHtml;
try {
  mosaicHtml = fs.readFileSync(path.join(__dirname, 'mosaic.html'));
} catch (e) {
  mosaicHtml = indexHtml;
}

let playHtml = indexHtml;
try {
  playHtml = fs.readFileSync(path.join(__dirname, 'play.html'));
} catch (e) {
  playHtml = indexHtml;
}

let newyearHtml = indexHtml;
try {
  newyearHtml = fs.readFileSync(path.join(__dirname, 'newyear.html'));
} catch (e) {
  newyearHtml = indexHtml;
}

function handler(req, res) {
  const url = (req.url || '/').split('?')[0].toLowerCase();

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');

  if (url.includes('newyear') || url.includes('party') || url.includes('2027') || url.includes('island')) {
    res.end(newyearHtml);
  } else if (url.includes('play') || url.includes('kulfi') || url.includes('game')) {
    res.end(playHtml);
  } else if (url.includes('mosaic') || url.includes('smile') || url.includes('narazgi') || url.includes('2026')) {
    res.end(mosaicHtml);
  } else if (url.includes('sorry') || url.includes('apology') || url.includes('maafi')) {
    res.end(sorryHtml);
  } else if (url.includes('tuchahiye') || url.includes('want') || url.includes('foryou')) {
    res.end(tuchahiyeHtml);
  } else if (url.includes('princess')) {
    res.end(princessHtml);
  } else if (url.includes('pamper')) {
    res.end(pamperHtml);
  } else {
    res.end(indexHtml);
  }
}

module.exports = handler;

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  const server = http.createServer(handler);
  server.listen(PORT, () => console.log(`Listening on ${PORT}`));
}
