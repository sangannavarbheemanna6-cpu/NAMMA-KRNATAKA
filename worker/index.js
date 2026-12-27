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
      if (!res.ok) continue;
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

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/fuel") {
      return handleFuel();
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }
    return new Response("Not found", { status: 404 });
  },
};
