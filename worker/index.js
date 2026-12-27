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
  { district: "bengaluru-urban", query: '"Bengaluru traffic" advisory OR diversion OR congestion OR "heavy traffic"' },
  { district: "mysuru", query: '"Mysuru traffic" OR "Mysore traffic" diversion OR congestion OR advisory' },
  { district: "dharwad", query: '"Hubballi traffic" OR "Hubli traffic" OR "Dharwad traffic" diversion OR congestion' },
  { district: "dakshina-kannada", query: '"Mangaluru traffic" OR "Mangalore traffic" diversion OR congestion OR jam' },
  { district: "belagavi", query: '"Belagavi traffic" OR "Belgaum traffic" diversion OR congestion' },
  { district: "kalaburagi", query: '"Kalaburagi traffic" OR "Gulbarga traffic" diversion OR congestion' },
  { district: "davanagere", query: '"Davanagere traffic" diversion OR congestion OR jam' },
  { district: "shivamogga", query: '"Shivamogga traffic" OR "Shimoga traffic" diversion OR congestion' },
  { district: "tumakuru", query: '"Tumakuru traffic" OR "Tumkur traffic" diversion OR congestion OR highway' },
  { district: "vijayapura", query: '"Vijayapura traffic" OR "Bijapur traffic" diversion OR congestion' },
  { district: "ballari", query: '"Ballari traffic" OR "Bellary traffic" diversion OR congestion' },
  { district: "udupi", query: '"Udupi traffic" diversion OR congestion OR jam' },
];
const TRAFFIC_FEEDS = TRAFFIC_CITIES.map(c => ({
  district: c.district,
  url: "https://news.google.com/rss/search?q=" + encodeURIComponent(c.query) + "&hl=en-IN&gl=IN&ceid=IN:en",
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
  const cutoff = Date.now() - 4 * 24 * 3600 * 1000;
  await Promise.all(TRAFFIC_FEEDS.map(async (feed) => {
    try {
      const res = await fetch(feed.url, { headers: { "User-Agent": "Mozilla/5.0 (compatible; NammaKarnataka/1.0)" } });
      if (!res.ok) return;
      const xml = await res.text();
      for (const block of xml.match(/<item>[\s\S]*?<\/item>/g) || []) {
        const title = decodeXml((block.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
        const link = decodeXml((block.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "");
        const pub = Date.parse((block.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || "");
        const source = decodeXml((block.match(/<source[^>]*>([\s\S]*?)<\/source>/) || [])[1] || "News report");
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
          activeUntil: new Date(pub + 48 * 3600 * 1000).toISOString(),
          sourceName: source,
          sourceUrl: link,
        });
      }
    } catch { /* one feed failing should not hide the other */ }
  }));
  items.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
  return new Response(JSON.stringify({ items: items.slice(0, 60) }), {
    status: items.length ? 200 : 502,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=900" },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/traffic") {
      return handleTraffic();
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
