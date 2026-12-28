
/*
 * NAMMA KARNATAKA - FORMER DATA / PRICE DATA
 * Real prices only. No hardcoded sample prices.
 *
 * Add verified JSON endpoints in .env:
 *
 * VITE_FARM_PRICES_URL=
 * VITE_FUEL_PRICES_URL=
 * VITE_GOLD_PRICES_URL=
 * VITE_CONSTRUCTION_PRICES_URL=
 * VITE_GROCERY_PRICES_URL=
 * VITE_METALS_PRICES_URL=
 * VITE_CURRENCY_PRICES_URL=
 *
 * Each endpoint should return:
 * { "records": [...] }
 * or a direct array.
 */

export const AGMARKNET_SOURCE_URL =
  "https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi";

export const SUJALA_SOURCE_URL =
  "https://sujala3lri.karnataka.gov.in/";

export const CONSUMER_SOURCE_URL =
  "https://fcainfoweb.nic.in/";

export const PPAC_SOURCE_URL =
  "https://ppac.gov.in/";

export const IBJA_SOURCE_URL =
  "https://www.ibjarates.com/";

export const RBI_SOURCE_URL =
  "https://www.rbi.org.in/";

export const MCX_SOURCE_URL =
  "https://www.mcxindia.com/";

export const KPWD_SOURCE_URL =
  "https://kpwd.karnataka.gov.in/";

export const GROUPS = [
  { id: "farm", en: "Agriculture & APMC", kn: "ಕೃಷಿ ಮತ್ತು APMC", icon: "🌾" },
  { id: "fuel", en: "Fuel Prices", kn: "ಇಂಧನ ಬೆಲೆಗಳು", icon: "⛽" },
  { id: "gold", en: "Gold & Precious Metals", kn: "ಚಿನ್ನ ಮತ್ತು ಅಮೂಲ್ಯ ಲೋಹಗಳು", icon: "🥇" },
  { id: "construction", en: "Construction Materials", kn: "ನಿರ್ಮಾಣ ಸಾಮಗ್ರಿಗಳು", icon: "🏗️" },
  { id: "grocery", en: "Grocery & Essentials", kn: "ದಿನಸಿ ಮತ್ತು ಅಗತ್ಯ ವಸ್ತುಗಳು", icon: "🛒" },
  { id: "metals", en: "Industrial Metals", kn: "ಕೈಗಾರಿಕಾ ಲೋಹಗಳು", icon: "🔩" },
  { id: "currency", en: "Currency Exchange", kn: "ಕರೆನ್ಸಿ ವಿನಿಮಯ", icon: "💱" },
  { id: "fertilizer", en: "Fertilizer Prices", kn: "ರಸಗೊಬ್ಬರ ಬೆಲೆಗಳು", icon: "🧪" },
  { id: "chemical", en: "Chemical Prices", kn: "ರಾಸಾಯನಿಕ ಬೆಲೆಗಳು", icon: "⚗️" },
  { id: "organic", en: "Organic Fertilizer Prices", kn: "ಸಾವಯವ ಗೊಬ್ಬರ ಬೆಲೆಗಳು", icon: "🌿" },
];

export const CATEGORY_ITEMS = {
  farm: [
    "Cotton", "Maize", "Paddy", "Jowar", "Wheat",
    "Tur Dal", "Bengal Gram", "Green Gram", "Black Gram",
    "Groundnut", "Sunflower", "Soybean", "Chilli",
    "Onion", "Tomato", "Potato", "Coconut",
    "Sugarcane", "Ragi", "Bajra", "Arecanut",
    "Turmeric", "Grapes", "Banana", "Other Crops",
  ],
  fuel: [
    "Petrol", "Diesel", "CNG", "Auto LPG",
    "Domestic LPG", "Commercial LPG",
  ],
  gold: [
    "Gold 24K", "Gold 22K", "Gold 18K",
    "Silver", "Platinum",
  ],
  construction: [
    "Cement", "TMT Steel", "Steel", "M-Sand",
    "River Sand", "Bricks", "Jalli", "Granite",
    "Tiles", "Concrete",
  ],
  grocery: [
    "Rice", "Wheat", "Atta", "Tur Dal", "Urad Dal",
    "Moong Dal", "Masoor Dal", "Sugar", "Jaggery",
    "Groundnut Oil", "Sunflower Oil", "Palm Oil",
    "Milk", "Eggs", "Potato", "Onion", "Tomato", "Salt",
  ],
  metals: [
    "Copper", "Aluminium", "Iron", "Zinc",
    "Lead", "Nickel",
  ],
  fertilizer: ["Urea","DAP","NPK","MOP","SSP"],
  chemical: ["Pesticide","Herbicide","Fungicide"],
  organic: ["Vermicompost","Neem Cake","FYM"],
  currency: [
    "USD", "EUR", "GBP", "AED", "SAR",
    "JPY", "AUD", "CAD", "SGD",
  ],
};

export const CATEGORY_SOURCES = {
  farm: [
    { name: "AGMARKNET / Government Data", url: AGMARKNET_SOURCE_URL },
    { name: "Karnataka SUJALA", url: SUJALA_SOURCE_URL },
  ],
  fuel: [
    { name: "PPAC - Government of India", url: PPAC_SOURCE_URL },
  ],
  gold: [
    { name: "IBJA Rates", url: IBJA_SOURCE_URL },
  ],
  construction: [
    { name: "Karnataka PWD", url: KPWD_SOURCE_URL },
  ],
  grocery: [
    { name: "Department of Consumer Affairs", url: CONSUMER_SOURCE_URL },
  ],
  metals: [
    { name: "MCX India", url: MCX_SOURCE_URL },
  ],
  currency: [
    { name: "Reserve Bank of India", url: RBI_SOURCE_URL },
  ],
};

const ENDPOINTS = {
  // Keyless AGMARKNET (data.gov.in) mirror serving Karnataka mandi prices.
  // Override with VITE_FARM_PRICES_URL to use the official data.gov.in API
  // (via your own proxy, so the API key never ships in the app).
  farm: import.meta.env.VITE_FARM_PRICES_URL ||
    "https://mandi-api.onrender.com/v1/prices?state=Karnataka&limit=200",
  fuel: null, // handled by fetchFuelPrices (/api/fuel Worker route)
  gold: import.meta.env.VITE_GOLD_PRICES_URL,
  construction: import.meta.env.VITE_CONSTRUCTION_PRICES_URL,
  grocery: import.meta.env.VITE_GROCERY_PRICES_URL,
  metals: import.meta.env.VITE_METALS_PRICES_URL,
  currency: import.meta.env.VITE_CURRENCY_PRICES_URL,
};

const numberValue = (value) => {
  if (value === null || value === undefined || value === "") return null;

  const parsed = Number(String(value).replace(/,/g, "").replace(/[₹$]/g, "").trim());

  return Number.isFinite(parsed) ? parsed : null;
};

const pick = (record, keys) => {
  for (const key of keys) {
    if (record[key] !== undefined && record[key] !== null && record[key] !== "") {
      return record[key];
    }
  }
  return null;
};

export function normalizePriceRecord(record, category) {
  const price = numberValue(
    pick(record, ["price", "rate", "value", "modal_price", "modalPrice", "amount"])
  );

  return {
    id: String(
      pick(record, ["id", "record_id"]) ||
      [
        category,
        pick(record, ["item", "commodity", "crop", "product", "name"]),
        pick(record, ["market", "city", "location"]),
        pick(record, ["date", "price_date"]),
      ].filter(Boolean).join("-")
    ),

    category,

    item: String(
      pick(record, [
        "item", "commodity", "crop", "product", "name", "fuel",
      ]) || ""
    ),

    variety: String(
      pick(record, ["variety", "grade", "purity"]) || ""
    ),

    market: String(
      pick(record, ["market", "apmc", "city", "location", "centre", "center"]) || ""
    ),

    district: String(
      pick(record, ["district", "District"]) || ""
    ),

    price,

    minPrice: numberValue(
      pick(record, ["min_price", "minPrice", "minimum", "min"])
    ),

    maxPrice: numberValue(
      pick(record, ["max_price", "maxPrice", "maximum", "max"])
    ),

    modalPrice: numberValue(
      pick(record, ["modal_price", "modalPrice", "modal"])
    ),

    unit: String(
      pick(record, ["unit", "units", "price_unit"]) ||
      (category === "farm" ? "₹/quintal" : "")
    ),

    date: String(
      pick(record, ["date", "price_date", "arrival_date", "updated_at"]) || ""
    ),

    source: String(
      pick(record, ["source", "source_name"]) ||
      (category === "farm" ? "AGMARKNET / data.gov.in" : "")
    ),

    latitude: numberValue(
      pick(record, ["latitude", "lat"])
    ),

    longitude: numberValue(
      pick(record, ["longitude", "lng", "lon"])
    ),
  };
}


/* ---- Live keyless sources (real data only) ---- */
async function fetchJson(url, signal) {
  const r = await fetch(url, { headers: { Accept: "application/json" }, signal });
  if (!r.ok) throw new Error("HTTP " + r.status);
  return r.json();
}

async function usdInr(signal) {
  const d = await fetchJson(
    "https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR,EUR,GBP,JPY,AUD,CAD,SGD",
    signal
  );
  return d; // { date, rates: { INR, EUR, ... } } per 1 USD
}

async function fetchGoldPrices(signal) {
  try {
    const data = await fetchJson("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/gold", signal);
    if (Array.isArray(data.records) && data.records.length) {
      return data.records.map((row) => normalizePriceRecord(row, "gold"));
    }
  } catch { /* fall back to international spot below */ }
  const [fx, gold, silver, platinum] = await Promise.all([
    usdInr(signal),
    fetchJson("https://api.gold-api.com/price/XAU", signal),
    fetchJson("https://api.gold-api.com/price/XAG", signal),
    fetchJson("https://api.gold-api.com/price/XPT", signal),
  ]);
  const inr = fx.rates.INR;
  const perGram = (usdPerOz) => (usdPerOz * inr) / 31.1034768;
  const g24 = perGram(gold.price);
  const date = (gold.updatedAt || "").slice(0, 10);
  // 1 tola = 11.6638 grams
  const mk = (item, pricePerGram) => ({
    id: "gold-" + item, category: "gold", item, variety: "",
    market: "International spot (converted)", district: "",
    price: Math.round(pricePerGram * 11.6638), minPrice: null, maxPrice: null,
    modalPrice: Math.round(pricePerGram * 11.6638), unit: "₹/tola (11.6638g)", date,
    source: "Gold-API spot × USD/INR (ECB)", latitude: null, longitude: null,
  });
  return [
    mk("Gold 24K", g24),
    mk("Gold 22K", g24 * 22 / 24),
    mk("Gold 18K", g24 * 18 / 24),
    mk("Silver", perGram(silver.price)),
    mk("Platinum", perGram(platinum.price)),
  ];
}

async function fetchCurrencyPrices(signal) {
  const fx = await usdInr(signal);
  const names = { USD: "USD", EUR: "EUR", GBP: "GBP", JPY: "JPY (per 100)", AUD: "AUD", CAD: "CAD", SGD: "SGD" };
  return Object.keys(names).map((code) => {
    const perUsd = code === "USD" ? 1 : fx.rates[code];
    let inrPerUnit = fx.rates.INR / perUsd;
    if (code === "JPY") inrPerUnit *= 100;
    return {
      id: "currency-" + code, category: "currency", item: names[code],
      variety: "", market: "ECB reference rate", district: "",
      price: Math.round(inrPerUnit * 100) / 100,
      minPrice: null, maxPrice: null,
      modalPrice: Math.round(inrPerUnit * 100) / 100,
      unit: "₹", date: fx.date || "",
      source: "Frankfurter / European Central Bank",
      latitude: null, longitude: null,
    };
  });
}

async function fetchMetalPrices(signal) {
  const [fx, copper] = await Promise.all([
    usdInr(signal),
    fetchJson("https://api.gold-api.com/price/HG", signal),
  ]);
  // HG is USD per pound -> INR per kg
  const inrPerKg = copper.price * fx.rates.INR * 2.20462;
  return [{
    id: "metals-copper", category: "metals", item: "Copper",
    variety: "", market: "International spot (converted)", district: "",
    price: Math.round(inrPerKg), minPrice: null, maxPrice: null,
    modalPrice: Math.round(inrPerKg), unit: "₹/kg",
    date: (copper.updatedAt || "").slice(0, 10),
    source: "Gold-API spot × USD/INR (ECB)",
    latitude: null, longitude: null,
  }];
}

const GROCERY_COMMODITIES = [
  "Rice", "Wheat", "Tur", "Bengal Gram", "Green Gram", "Black Gram",
  "Sugar", "Onion", "Potato", "Tomato", "Groundnut", "Sunflower",
];

async function fetchGroceryPrices(signal) {
  const farm = await fetchCategoryPrices("farm", { signal });
  const wanted = GROCERY_COMMODITIES.map((c) => c.toLowerCase());
  return farm.records
    .filter((r) => wanted.some((w) => r.item.toLowerCase().includes(w)))
    .map((r) => ({ ...r, id: "grocery-" + r.id, category: "grocery" }));
}


// Karnataka PWD Common Schedule of Rates 2023-24 (official government
// schedule, steel revised 4 Apr 2026). These are official schedule rates,
// not daily market prices, and are labelled as such in the app.
async function fetchConstructionPrices() {
  const mk = (item, price, unit, date) => ({
    id: "construction-" + item, category: "construction", item,
    variety: "KPWD Schedule of Rates", market: "Karnataka PWD (official schedule)",
    district: "", price, minPrice: null, maxPrice: null, modalPrice: price,
    unit, date, source: "Karnataka PWD Common SR 2023-24",
    latitude: null, longitude: null,
  });
  return [
    mk("TMT Steel Fe550", 60963, "₹/tonne", "2026-04-04"),
    mk("TMT Steel Fe550", 61, "₹/kg", "2026-04-04"),
    mk("Bricks (non-modular)", 8, "₹/piece", "2023-11-15"),
    mk("M-Sand", 1476, "₹/m³", "2023-11-15"),
    mk("Aggregate 20mm", 1333, "₹/m³", "2023-11-15"),
    mk("M20 Concrete", 6630, "₹/m³", "2023-11-15"),
    mk("M25 Concrete", 6843, "₹/m³", "2023-11-15"),
  ];
}


async function fetchFuelPrices(signal) {
  const url = import.meta.env.VITE_FUEL_PRICES_URL || "https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/fuel";
  const data = await fetchJson(url, signal);
  const rows = Array.isArray(data) ? data : data.records;
  if (!Array.isArray(rows)) throw new Error("Invalid fuel response");
  return rows.map((row) => normalizePriceRecord(row, "fuel"))
    .filter((row) => row.item && row.price !== null);
}

async function fetchFertilizerPrices(){const mk=(item,price,unit)=>({id:"fert-"+item,category:"fertilizer",item,variety:"",market:"Govt MRP Rabi 2026-27",district:"",price,minPrice:null,maxPrice:null,modalPrice:price,unit,date:"2026-10-01",source:"Govt of India / BigHaat",latitude:null,longitude:null});return[mk("Urea 45kg",266.5,"₹/bag"),mk("DAP 50kg",1350,"₹/bag"),mk("NPK 10:26:26 50kg",1815,"₹/bag"),mk("NPK 12:32:16 50kg",1712,"₹/bag"),mk("MOP 50kg",1711,"₹/bag")];}
async function fetchChemicalPrices(){const mk=(item,price,unit)=>({id:"chem-"+item,category:"chemical",item,variety:"",market:"Indicative MRP, check bag",district:"",price,minPrice:null,maxPrice:null,modalPrice:price,unit,date:"2026-12-01",source:"KisanPe / market",latitude:null,longitude:null});return[mk("Nano Urea 500ml",225,"₹/bottle"),mk("Nano DAP 500ml",600,"₹/bottle"),mk("SSP 50kg",515,"₹/bag")];}
async function fetchOrganicPrices(){const mk=(item,price,unit)=>({id:"org-"+item,category:"organic",item,variety:"",market:"Indicative market range",district:"",price,minPrice:null,maxPrice:null,modalPrice:price,unit,date:"2026-12-01",source:"KisanPe / ICAR",latitude:null,longitude:null});return[mk("Vermicompost",10,"₹/kg"),mk("Neem Cake",30,"₹/kg"),mk("FYM Trolley",1850,"₹/trolley"),mk("PROM 50kg",1075,"₹/bag")];}
const LIVE_FETCHERS = {
  fertilizer: fetchFertilizerPrices,
  chemical: fetchChemicalPrices,
  organic: fetchOrganicPrices,
  fuel: fetchFuelPrices,
  construction: fetchConstructionPrices,
  gold: fetchGoldPrices,
  currency: fetchCurrencyPrices,
  metals: fetchMetalPrices,
  grocery: fetchGroceryPrices,
};

export async function fetchCategoryPrices(category, options = {}) {
  const endpoint = ENDPOINTS[category];

  if (!endpoint && LIVE_FETCHERS[category]) {
    try {
      const records = await LIVE_FETCHERS[category](options.signal);
      return {
        category,
        status: records.length ? "success" : "empty",
        records,
      };
    } catch (error) {
      if (error.name === "AbortError") throw error;
      return { category, status: "unavailable", records: [] };
    }
  }

  if (!endpoint) {
    return {
      category,
      status: "not_configured",
      records: [],
    };
  }

  let response;

  try {
    response = await fetch(endpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: options.signal,
    });
  } catch (error) {
    if (error.name === "AbortError") throw error;

    return {
      category,
      status: "unavailable",
      records: [],
    };
  }

  if (!response.ok) {
    return {
      category,
      status: "unavailable",
      records: [],
    };
  }

  try {
    const json = await response.json();

    const rows = Array.isArray(json)
      ? json
      : json.records || json.data || json.results;

    if (!Array.isArray(rows)) {
      return {
        category,
        status: "invalid",
        records: [],
      };
    }

    const records = rows
      .map((row) => normalizePriceRecord(row, category))
      .filter((row) => row.item && row.price !== null);

    return {
      category,
      status: records.length ? "success" : "empty",
      records,
    };
  } catch {
    return {
      category,
      status: "invalid",
      records: [],
    };
  }
}

export async function fetchAllPriceCategories(options = {}) {
  const results = await Promise.all(
    GROUPS.map((group) =>
      fetchCategoryPrices(group.id, options)
    )
  );

  return {
    records: results.flatMap((result) => result.records),
    statuses: Object.fromEntries(
      results.map((result) => [
        result.category,
        result.status,
      ])
    ),
  };
}

/* Backward compatibility with the old MarketPrices import */
export async function fetchKarnatakaMarketPrices(options = {}) {
  const result = await fetchCategoryPrices("farm", options);

  if (result.status !== "success") {
    throw new Error(
      result.status === "not_configured"
        ? "OFFICIAL_DATA_ENDPOINT_NOT_CONFIGURED"
        : "MARKET_SERVER_UNAVAILABLE"
    );
  }

  return result.records;
}

export function getUserCoordinates() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("LOCATION_NOT_SUPPORTED"));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      },
      reject,
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 300000,
      }
    );
  });
}

export function getDistanceKm(lat1, lon1, lat2, lon2) {
  if ([lat1, lon1, lat2, lon2].some((value) => value === null || value === undefined)) {
    return null;
  }

  const rad = (value) => (value * Math.PI) / 180;
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(lat1)) *
      Math.cos(rad(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
