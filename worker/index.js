
const NK_ICON_B64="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";
function nkIcon(){const bin=atob(NK_ICON_B64);const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);return new Response(bytes,{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=86400"}});}
// NAMMA KARNATAKA Cloudflare Worker
// /api/fuel — daily Bengaluru petrol & diesel prices.
// Source pages mirror the oil marketing companies' daily revisions.
// Parsed server-side (browser CORS blocks direct fetching), cached 1 hour.

const FUEL_PAGES = [
  { item: "Petrol", url: "https://www.goodreturns.in/petrol-price-in-bangalore.html" },
  { item: "Diesel", url: "https://www.goodreturns.in/diesel-price-in-bangalore.html" },
];

function parseFuelPage(html, item) {
  // Title looks like: "Petrol Price in Bangalore, Petrol Rate Today (27th Dec, 2026), Rs. 111.68/Ltr"
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "";
  const priceMatch = title.match(/Rs\.?\s*([\d,]+\.\d{2})\s*\/\s*Ltr/i);
  const dateMatch = title.match(/\((\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3})[a-z]*,?\s+(\d{4})\)/);
  if (!priceMatch) return null;

  const months = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
  const date = dateMatch
    ? `${dateMatch[3]}-${months[dateMatch[2]] || "01"}-${dateMatch[1].padStart(2, "0")}`
    : new Date().toISOString().slice(0, 10);

  const price = Number(priceMatch[1].replace(/,/g, ""));
  return {
    id: "fuel-" + item.toLowerCase(),
    category: "fuel",
    item,
    variety: "",
    market: "Bengaluru",
    district: "Bengaluru Urban",
    price,
    minPrice: null,
    maxPrice: null,
    modalPrice: price,
    unit: "₹/litre",
    date,
    source: "Goodreturns (daily OMC revision)",
    latitude: null,
    longitude: null,
  };
}

async function handleFuel() {
  const records = [];
  for (const page of FUEL_PAGES) {
    try {
      const res = await fetch(page.url, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaKarnataka/1.0)" },
      });
      if (!res.ok) return;
      const record = parseFuelPage(await res.text(), page.item);
      if (record) records.push(record);
    } catch {
      // one fuel failing should not hide the other
    }
  }

  return new Response(JSON.stringify({ records }), {
    status: records.length ? 200 : 502,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "public, max-age=3600",
    },
  });
}


// /api/traffic — live Karnataka traffic updates from dated news reports.
// Bengaluru Traffic Police publishes advisories on its website/app/X with no
// public API, so we surface real, dated reports (source + time shown in app)
// and keep official links in the app. No sample/fabricated alerts.
const TRAFFIC_CITIES = [
  { district: "bengaluru-urban", query: "Bengaluru traffic advisory diversion congestion" },
  { district: "mysuru", query: "Mysuru traffic advisory diversion congestion" },
  { district: "dharwad", query: "Hubballi traffic advisory diversion congestion" },
  { district: "dakshina-kannada", query: "Mangaluru traffic advisory diversion congestion" },
  { district: "belagavi", query: "Belagavi traffic advisory diversion congestion" },
  { district: "kalaburagi", query: "Kalaburagi traffic advisory diversion congestion" },
  { district: "davanagere", query: "Davanagere traffic advisory diversion congestion" },
  { district: "shivamogga", query: "Shivamogga traffic advisory diversion congestion" },
  { district: "tumakuru", query: "Tumakuru traffic advisory diversion congestion" },
  { district: "vijayapura", query: "Vijayapura traffic advisory diversion congestion" },
  { district: "ballari", query: "Ballari traffic advisory diversion congestion" },
  { district: "udupi", query: "Udupi traffic advisory diversion congestion" },
];
const TRAFFIC_FEEDS = TRAFFIC_CITIES.map(c => ({
  district: c.district,
  url: "https://www.bing.com/news/search?q=" + encodeURIComponent(c.query.replace(/"/g, "")) + "&format=RSS",
}));
const TRAFFIC_KEYWORDS = /traffic|jam|congestion|diversion|advisory|blocked|road closed|restriction|slow-moving|parking ban/i;

function decodeXml(s) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").trim();
}

function classifyTraffic(title) {
  const t = title.toLowerCase();
  if (/road closed|closure|blocked/.test(t)) return "road-closure";
  if (/diversion|alternate|alternative route/.test(t)) return "diversion";
  if (/restriction|parking ban|no parking|ban/.test(t)) return "restriction";
  if (/highway|expressway/.test(t)) return "highway";
  if (/rain|flood|weather/.test(t)) return "weather";
  if (/work|construction|white-top/.test(t)) return "construction";
  return "traffic";
}

async function handleTraffic() {
  const items = [];
  const seen = new Set();
  const cutoff = Date.now() - 7 * 24 * 3600 * 1000;
  await Promise.all(TRAFFIC_FEEDS.map(async (feed) => {
    try {
      const res = await fetch(feed.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaKarnataka/1.0)" } });
      if (!res.ok) return;
      const xml = await res.text();
      for (const block of xml.match(/<item>[\s\S]*?<\/item>/g) || []) {
        const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
        const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "");
        const pub = Date.parse((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || "");
        const source = decodeXml((block.match(/<News:Source>([\s\S]*?)<\/News:Source>/) || [])[1] || "News report");
        if (!title || !link || !Number.isFinite(pub) || pub < cutoff) continue;
        if (!TRAFFIC_KEYWORDS.test(title)) continue;
        const cleanTitle = title.replace(/\s+-\s+[^-]+$/, "").trim();
        if (seen.has(cleanTitle.toLowerCase())) continue;
        seen.add(cleanTitle.toLowerCase());
        items.push({
          id: "traffic-" + pub + "-" + items.length,
          titleEn: cleanTitle,
          titleKn: cleanTitle,
          descriptionEn: "Live traffic update reported by " + source + ". Tap the source link for full details and follow traffic police instructions.",
          descriptionKn: source + " ವರದಿ ಮಾಡಿದ ನೇರ ಸಂಚಾರ ಮಾಹಿತಿ. ಪೂರ್ಣ ವಿವರಕ್ಕೆ ಮೂಲ ಲಿಂಕ್ ಒತ್ತಿ, ಸಂಚಾರ ಪೊಲೀಸರ ಸೂಚನೆ ಪಾಲಿಸಿ.",
          category: classifyTraffic(cleanTitle),
          district: feed.district,
          publishedAt: new Date(pub).toISOString(),
          activeUntil: new Date(pub + 7 * 24 * 3600 * 1000).toISOString(),
          sourceName: source,
          sourceUrl: link.replace(/^http:/, "https:"),
        });
      }
    } catch { /* one feed failing should not hide the other */ }
  }));
  items.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  // Bing sometimes returns nothing to Cloudflare IPs; serve last good copy.
  try {
    const cache = caches.default;
    const cacheKey = new Request("https://namma-karnataka.internal/api/traffic-last-good");
    if (items.length) {
      await cache.put(cacheKey, new Response(JSON.stringify({ items: items.slice(0, 60) }), {
        headers: { "Content-Type": "application/json", "Cache-Control": "public, max-age=86400" },
      }));
    } else {
      const cached = await cache.match(cacheKey);
      if (cached) {
        const data = await cached.json();
        if (Array.isArray(data.items) && data.items.length) items.push(...data.items);
      }
    }
  } catch { /* cache is best-effort */ }
  return new Response(JSON.stringify({ items: items.slice(0, 60) }), {
    status: items.length ? 200 : 502,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=900" },
  });
}


// /api/gold — Bengaluru gold & silver rates (India retail, per tola 11.6638g)
const TOLA_GRAMS = 11.6638;
async function handleGold() {
  const records = [];
  const today = new Date().toISOString().slice(0, 10);
  const mk = (item, perGram) => ({
    id: "gold-" + item, category: "gold", item, variety: "",
    market: "Bengaluru", district: "Bengaluru Urban",
    price: Math.round(perGram * TOLA_GRAMS), minPrice: null, maxPrice: null,
    modalPrice: Math.round(perGram * TOLA_GRAMS), unit: "₹/tola (11.6638g)",
    date: today, source: "Goodreturns Bengaluru daily rate", latitude: null, longitude: null,
  });
  try {
    const res = await fetch("https://www.goodreturns.in/gold-rates/bangalore.html", {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaKarnataka/1.0)" },
    });
    const html = await res.text();
    const clean = html.replace(/&#x20b9;|&#[0-9]+;/g, "Rs ");
    const m = clean.match(/stands at\s*<strong>Rs\s*([0-9,]+)<\/strong>\s*per gram for 24 karat[\s\S]*?<strong>Rs\s*([0-9,]+)<\/strong>\s*per gram for 22 karat[\s\S]*?<strong>Rs\s*([0-9,]+)<\/strong>\s*per gram for 18/i);
    if (m) {
      records.push(mk("Gold 24K", Number(m[1].replace(/,/g, ""))));
      records.push(mk("Gold 22K", Number(m[2].replace(/,/g, ""))));
      records.push(mk("Gold 18K", Number(m[3].replace(/,/g, ""))));
    }
  } catch {}
  try {
    const res = await fetch("https://www.goodreturns.in/silver-rates/bangalore.html", {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaKarnataka/1.0)" },
    });
    const html = await res.text();
    const cleanS = html.replace(/&#x20b9;|&#[0-9]+;/g, "Rs ");
    const m = cleanS.match(/silver in Bangalore today is\s*<strong>Rs\s*([0-9,]+(?:\.[0-9]+)?)<\/strong>\s*per gram/i);
    if (m) records.push(mk("Silver", Number(m[1].replace(/,/g, ""))));
  } catch {}
  return new Response(JSON.stringify({ records }), {
    status: records.length ? 200 : 502,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=3600" },
  });
}


// /api/rss?url=... — RSS proxy returning rss2json-shaped JSON
async function handleRss(url) {
  const target = url.searchParams.get("url") || "";
  if (!/^https:\/\//.test(target)) return new Response(JSON.stringify({status:"error",items:[]}),{status:400,headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}});
  try {
    const res = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaKarnataka/1.0)" } });
    const xml = await res.text();
    const items = [];
    const blocks = xml.split(/<item[\s>]/).slice(1, 31);
    const pick = (b, tag) => {
      const m = b.match(new RegExp("<" + tag + "[^>]*>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</" + tag + ">", "i"));
      return m ? m[1].trim() : "";
    };
    for (const b of blocks) {
      const img = (b.match(/<media:content[^>]+url="([^"]+)"/i) || b.match(/<enclosure[^>]+url="([^"]+)"/i) || [])[1] || "";
      items.push({ title: pick(b,"title"), link: pick(b,"link"), pubDate: pick(b,"pubDate"), description: pick(b,"description"), thumbnail: img, "media:content": img ? {url: img} : null });
    }
    return new Response(JSON.stringify({ status: "ok", items }), { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=600" } });
  } catch {
    return new Response(JSON.stringify({status:"error",items:[]}),{status:502,headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}});
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (/^\/(apple-touch-icon|icon-\d+(-maskable)?|nk-icon)\.png$/.test(url.pathname)) return nkIcon();
    if (url.pathname === "/api/traffic") {
      return handleTraffic();
    }
    if (url.pathname === "/api/rss") {
      return handleRss(url);
    }
    if (url.pathname === "/api/gold") {
      return handleGold();
    }
    if (url.pathname === "/api/fuel") {
      return handleFuel();
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  },
};
