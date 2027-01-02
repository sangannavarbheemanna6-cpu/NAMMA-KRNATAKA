import {buildPushPayload} from "@block65/webcrypto-web-push";
const VAPID_PUBLIC="BM1e42SScVmoP764C82CoxnNwGXb7Epi8_wRVZC-frMIgcwFLvtv4mBfIaAWjjwkYXzrbU1m7G9vxIZU7z6LrVo";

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


async function sendFcm(env,title,body,url){
  try{
    if(!env.NK_KV||!env.FIREBASE_PRIVATE_KEY||!env.FIREBASE_CLIENT_EMAIL)return;
    const list=await env.NK_KV.list({prefix:"fcm:"}); if(!list.keys.length)return;
    const b64u=(b)=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
    const enc=new TextEncoder(); const now=Math.floor(Date.now()/1000);
    const head=b64u(enc.encode(JSON.stringify({alg:"RS256",typ:"JWT"})));
    const claim=b64u(enc.encode(JSON.stringify({iss:env.FIREBASE_CLIENT_EMAIL,scope:"https://www.googleapis.com/auth/firebase.messaging",aud:"https://oauth2.googleapis.com/token",iat:now,exp:now+3600})));
    const pem=env.FIREBASE_PRIVATE_KEY.replace(/\\n/g,"\n");
    const der=Uint8Array.from(atob(pem.replace(/-----[^-]+-----/g,"").replace(/\s/g,"")),c=>c.charCodeAt(0));
    const key=await crypto.subtle.importKey("pkcs8",der,{name:"RSASSA-PKCS1-v1_5",hash:"SHA-256"},false,["sign"]);
    const sig=await crypto.subtle.sign("RSASSA-PKCS1-v1_5",key,enc.encode(head+"."+claim));
    const jwt=head+"."+claim+"."+b64u(sig);
    const tr=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:"grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion="+jwt});
    const tj=await tr.json(); if(!tj.access_token)return;
    for(const k of list.keys){ const token=await env.NK_KV.get(k.name); if(!token)continue;
      await fetch("https://fcm.googleapis.com/v1/projects/namma-karnataka-44254/messages:send",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+tj.access_token},body:JSON.stringify({message:{token,notification:{title,body},data:{url},android:{priority:"high"}}})});
    }
  }catch(e){}
}


async function nkTranslatePush(text,lang){if(!lang||lang==="en"||lang==="bi")return text; try{const r=await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl="+lang+"&dt=t&q="+encodeURIComponent(text));const d=await r.json();return (d[0]||[]).map(y=>y[0]).join("")||text;}catch(e){return text;}} async function sendWebPush(env, subs, title, body, navigate) {
  const statuses = [];
  for (const { key, s } of subs) {
    try {
      const payload = await buildPushPayload(
        { data: JSON.stringify({ web_push: 8030, notification: { title: await nkTranslatePush(title,s.lang), body: await nkTranslatePush(body,s.lang), navigate } }),
          options: { ttl: 3600, urgency: "high" } },
        s,
        { subject: "mailto:sangannavarbheemanna6@gmail.com", publicKey: VAPID_PUBLIC, privateKey: env.VAPID_PRIVATE }
      );
      const r = await fetch(s.endpoint, { method: "POST", headers: payload.headers, body: payload.body });
      statuses.push(r.status);
      // Stale subscription (app reinstalled / OFF then ON with a fresh endpoint):
      // remove it once so it is not sent to again and cannot duplicate.
      if ((r.status === 404 || r.status === 410) && env.NK_KV) {
        try { await env.NK_KV.delete(key); } catch (e) {}
      }
    } catch (e) { statuses.push("err"); }
  }
  return statuses;
}

export default { async scheduled(event,env,ctx){
  const FEEDS=[["News","https://www.thehindu.com/news/national/karnataka/feeder/default.rss","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/-2128936835.cms","/news"],["News","https://www.thehindu.com/news/national/feeder/default.rss","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/296589292.cms","/news"],["News","https://www.thehindu.com/sci-tech/agriculture/feeder/default.rss","/news"],["News","https://www.thehindubusinessline.com/feeder/default.rss","/news"],["News","https://economictimes.indiatimes.com/rssfeedstopstories.cms","/news"],["News","https://www.thehindu.com/education/feeder/default.rss","/news"],["News","https://www.thehindu.com/sport/feeder/default.rss","/news"],["News","https://www.thehindu.com/sci-tech/technology/feeder/default.rss","/news"],["News","https://www.thehindu.com/sci-tech/health/feeder/default.rss","/news"],["News","https://www.thehindu.com/sci-tech/energy-and-environment/feeder/default.rss","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/1898055.cms","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/4719148.cms","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/66949542.cms","/news"],["News","https://economictimes.indiatimes.com/tech/rssfeeds/13357270.cms","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/3908999.cms","/news"],["News","https://timesofindia.indiatimes.com/rssfeeds/2647163.cms","/news"],["Education","https://www.thehindu.com/education/feeder/default.rss","/education"],["Youth","https://timesofindia.indiatimes.com/rssfeeds/913168846.cms","/youth-hub"],["Education","https://timesofindia.indiatimes.com/rssfeeds/913168846.cms","/education"],["Weather","https://www.bing.com/news/search?q=Karnataka+weather+rain&format=rss","/weather"],["Traffic","https://www.bing.com/news/search?q=Karnataka+traffic&format=rss","/traffic"],["Govt","https://www.bing.com/news/search?q=Karnataka+government+scheme&format=rss","/govt-services"],["Health","https://www.bing.com/news/search?q=Karnataka+health&format=rss","/health"],["Market","https://www.bing.com/news/search?q=Karnataka+mandi+price&format=rss","/market-prices"],["Agriculture","https://www.bing.com/news/search?q=Karnataka+agriculture+farmer&format=rss","/market-prices"],["Youth","https://www.bing.com/news/search?q=Karnataka+jobs+exam&format=rss","/youth-hub"],["Bus","https://www.bing.com/news/search?q=KSRTC+BMTC+bus&format=rss","/bus"],["Tourism","https://www.bing.com/news/search?q=Karnataka+tourism&format=rss","/tourism"],["Education","https://www.bing.com/news/search?q=SSP+scholarship+Karnataka&format=rss","/education"],["Govt","https://www.bing.com/news/search?q=Seva+Sindhu+Karnataka&format=rss","/govt-services"],["Education","https://www.bing.com/news/search?q=KEA+Karnataka+admission&format=rss","/education"],["Emergency","https://www.bing.com/news/search?q=Karnataka+emergency+alert&format=rss","/emergency-services"]];
  if(!env.NK_KV)return;
  // All notification state lives in ONE KV key, written at most once per cron
  // run (cron is */5, so at most 288 writes/day, well under the 1,000/day
  // free limit). Before this, every feed/price save was its own KV write and
  // the daily limit was exhausted, which stopped subscription saves.
  let state=await env.NK_KV.get("notif_state_v1","json");
  let dirty=false;
  if(!state||typeof state!=="object"||!state.seen){
    state={seen:{},prices:null,lastPriceNotify:0,last:{}};
    // One-time migration (reads only) from the old per-feed keys, so items
    // already notified do not notify again after this change.
    for(const [name,feed] of FEEDS){
      let h=0; for(const c of feed)h=(h*31+c.charCodeAt(0))>>>0;
      const old=await env.NK_KV.get("seen_"+name+"_"+h,"json");
      if(Array.isArray(old))state.seen[name+"_"+h]=old;
    }
    state.prices=await env.NK_KV.get("last_prices","json");
    state.lastPriceNotify=Number(await env.NK_KV.get("last_price_notify")||0);
    dirty=true;
  }
  const list=await env.NK_KV.list({prefix:"sub:"});
  const subs=[];
  for(const k of list.keys){
    const s=await env.NK_KV.get(k.name,"json");
    if(s&&s.keys&&s.endpoint&&!s.endpoint.includes("example.com"))subs.push({key:k.name,s});
  }
  let sentCount=0;
  try{
    const prices={}; const gj=await (await handleGold()).json().catch(()=>({})); for(const r of gj.records||[])prices[r.item]=r.price; const fj=await (await handleFuel()).json().catch(()=>({})); for(const r of fj.records||[])prices[r.item]=r.price; try{ const c=await (await fetch("https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR,EUR,GBP,JPY,AUD,CAD,SGD")).json(); if(c.rates)for(const k of Object.keys(c.rates))prices["USD/"+k]=Math.round(c.rates[k]*100)/100; }catch(e){} try{ for(const s of ["XPT","HG"]){ const m=await (await fetch("https://api.gold-api.com/price/"+s)).json(); if(m.price)prices[s]=Math.round(m.price*100)/100; } }catch(e){} try{ const md=await (await fetch("https://mandi-api.onrender.com/v1/prices?state=Karnataka&limit=200")).json(); const rows=md.data||md.records||md||[]; if(Array.isArray(rows)&&rows.length){ const top=[...rows].filter(r=>!["Sheep","Goat","Bull","Ox","Ram"].includes(r.commodity)).sort((a,b)=>(b.modal_price||b.modalPrice||0)-(a.modal_price||a.modalPrice||0))[0]; if(top)prices["Mandi Top"]=(top.commodity||"")+" "+(top.modal_price||top.modalPrice||"")+" "+(top.arrival_date||top.date||""); prices["Mandi Records"]=rows.length+" "+(rows[0].arrival_date||rows[0].date||""); } }catch(e){}
    const oldPrices=state.prices;
    if(JSON.stringify(oldPrices)!==JSON.stringify(prices)){ state.prices=prices; dirty=true; }
    if(oldPrices&&Date.now()-(state.lastPriceNotify||0)>6*3600*1000){
      const changed=Object.keys(prices).filter(k=>oldPrices[k]!==undefined&&String(oldPrices[k])!==String(prices[k]));
      if(changed.length){
        const body=changed.slice(0,4).map(k=>k+": "+prices[k]).join(" \u2022 ");
        await sendWebPush(env,subs,"NAMMA KARNATAKA - Price Update",body,
          "https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/market-prices?src="+
          encodeURIComponent("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/market-prices")+
          "&t="+encodeURIComponent(body)+"&p=Market");
        await sendFcm(env,"NAMMA KARNATAKA - Price Update",body,
          "https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/market-prices");
        sentCount++;
        state.lastPriceNotify=Date.now(); dirty=true;
      }
    }
  }catch(e){}
  for(const [name,feed,page] of FEEDS){
    if(sentCount>=3)break;
    try{
      const r=await fetch(feed); const x=await r.text();
      const items=[];
      const re=/<item>[\s\S]*?<title>(?:<!\[CDATA\[)?([^\]<]+)[\s\S]*?<link>(?:<!\[CDATA\[)?([^\]<]+)/g;
      let m;
      while((m=re.exec(x))&&items.length<10){
        const title=m[1].trim(); const link=m[2].trim();
        if(title)items.push({title,link});
      }
      if(!items.length)continue;
      let h=0; for(const c of feed)h=(h*31+c.charCodeAt(0))>>>0;
      const seenKey=name+"_"+h;
      const seen=state.seen[seenKey];
      if(!Array.isArray(seen)){ state.seen[seenKey]=items.map(i=>i.title); dirty=true; continue; }
      const fresh=items.filter(i=>!seen.includes(i.title));
      if(!fresh.length)continue;
      const item=fresh[0]; const link=item.link||page;
      const srcUrl=(()=>{ try{ const u=new URL(link.replace(/&amp;/g,"&")); return u.searchParams.get("url")||link; }catch(e){ return link; } })();
      const navigate="https://namma-krnataka.sangannavarbheemanna6-515.workers.dev"+page+
        "?src="+encodeURIComponent(srcUrl)+"&t="+encodeURIComponent(item.title)+"&p="+encodeURIComponent(name);
      await sendWebPush(env,subs,"NAMMA KARNATAKA - "+name,item.title,navigate);
      await sendFcm(env,"NAMMA KARNATAKA - "+name,item.title,navigate);
      sentCount++;
      state.seen[seenKey]=[...new Set([...seen,...items.map(i=>i.title)])].slice(-100);
      state.last[name]=item.title;
      dirty=true;
    }catch(e){}
  }
  if(dirty)await env.NK_KV.put("notif_state_v1",JSON.stringify(state));
},
  async fetch(request, env) {
    const url = new URL(request.url);
    if (/^\/(apple-touch-icon|icon-\d+(-maskable)?|nk-icon)\.png$/.test(url.pathname)) return nkIcon();
    if(url.pathname==="/api/test-push"){
      const list=await env.NK_KV.list({prefix:"sub:"});
      const subs=[];
      for(const k of list.keys){ const s=await env.NK_KV.get(k.name,"json"); if(s&&s.keys&&s.endpoint&&!s.endpoint.includes("example.com"))subs.push({key:k.name,s}); }
      const statuses=await sendWebPush(env,subs,"NAMMA KARNATAKA","Notification test success 💛","https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/");
      return new Response(JSON.stringify({sent:statuses.length?String(statuses[statuses.length-1])+":":"0",statuses,subs:subs.length}),{headers:{"Content-Type":"application/json"}});
    }
    if(url.pathname==="/api/portal"){ const target=url.searchParams.get("url")||""; try{ const u=new URL(target); if(u.protocol!=="https:"&&u.protocol!=="http:")throw 0; const r=await fetch(u.toString(),{headers:{"User-Agent":"Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1","Accept":"text/html,application/xhtml+xml","Accept-Language":"en-IN,en;q=0.9,kn;q=0.8"},redirect:"follow"}); let h=await r.text(); if(r.status>=400||/access denied|403 forbidden/i.test(h.slice(0,2000))){ const jr=await fetch("https://r.jina.ai/"+u.toString()); const jt=await jr.text(); if(jt&&jt.length>50){ const esc=jt.replace(/&/g,"&amp;").replace(/</g,"&lt;"); h='<html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;background:#062417;color:#fff;padding:18px;line-height:1.7;white-space:pre-wrap;word-break:break-word}</style></head><body>'+esc+'</body></html>'; } } h=h.replace(/<meta[^>]+content-security-policy[^>]*>/gi,""); if(h.length<500||/error code:/.test(h.slice(0,500)))h='<html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font-family:system-ui;background:#062417;color:#fff;padding:24px;line-height:1.7;text-align:center}</style></head><body><h2>NAMMA KARNATAKA</h2><p>Information load agtide, swalpa time matte try madu 💛</p></body></html>'; const base='<base href="'+r.url+'">'; h=h.includes("<head")?h.replace(/<head[^>]*>/i,"$&"+base):base+h; return new Response(h,{headers:{"Content-Type":"text/html; charset=utf-8","Access-Control-Allow-Origin":"*","Cache-Control":"public, max-age=300"}}); }catch(e){ return new Response("load failed",{status:502,headers:{"Access-Control-Allow-Origin":"*"}}); } }
    if(url.pathname==="/api/unsubscribe"&&request.method==="POST"){ const s=await request.json(); if(env.NK_KV&&s.endpoint) await env.NK_KV.delete("sub:"+s.endpoint.slice(-40)); if(env.NK_KV&&s.fcm) await env.NK_KV.delete("fcm:"+s.fcm.slice(-40)); return new Response(JSON.stringify({ok:true}),{headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}}); }
    if(url.pathname==="/api/subscribe"&&request.method==="POST"){ const s=await request.json(); if(env.NK_KV&&s.endpoint) await env.NK_KV.put("sub:"+s.endpoint.slice(-40),JSON.stringify(s)); if(env.NK_KV&&s.fcm) await env.NK_KV.put("fcm:"+s.fcm.slice(-40),s.fcm); return new Response(JSON.stringify({ok:true}),{headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}}); }
    if(url.pathname==="/api/bus-live"){ const slug=(url.searchParams.get("slug")||"").replace(/[^a-z0-9-]/g,""); if(!slug)return new Response(JSON.stringify({rows:[]}),{headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}}); try{ const r=await fetch("https://kempubus.in/bus-stand-timetable/"+slug+"/",{headers:{"User-Agent":"Mozilla/5.0"}}); const h=await r.text(); const rows=[]; const trs=h.match(/<tr[\s\S]*?<\/tr>/g)||[]; for(const tr of trs){ const cells=[...tr.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m=>m[1].replace(/<[^>]+>/g,"").trim()); if(cells.length>=5&&/\d{1,2}:\d{2}\s*(AM|PM)/.test(cells[4]))rows.push({from:cells[0],to:cells[1],cls:cells[2],via:cells[3],time:cells[4]}); if(rows.length>=300)break; } return new Response(JSON.stringify({rows,updated:new Date().toISOString()}),{headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*","Cache-Control":"public, max-age=3600"}}); }catch(e){ return new Response(JSON.stringify({rows:[]}),{headers:{"Content-Type":"application/json","Access-Control-Allow-Origin":"*"}}); } }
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
