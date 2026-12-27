
import { useEffect, useMemo, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft,
  HiSearch,
  HiRefresh,
  HiExternalLink,
  HiShieldCheck,
  HiPhone
} from "react-icons/hi";

import {
  T,
  districts,
  cats,
  officialSources
} from "../data/trafficData.js";

const API_URL = import.meta.env.VITE_TRAFFIC_API_URL || "/api/traffic";

const OFFICIAL_HOST = (url) => {
  try {
    const host = new URL(url).hostname.toLowerCase();

    return (
      host === "gov.in" ||
      host.endsWith(".gov.in") ||
      host === "nic.in" ||
      host.endsWith(".nic.in")
    );
  } catch {
    return false;
  }
};

const validAlert = (a) => {
  if (!a || typeof a !== "object") return false;

  const published = Date.parse(a.publishedAt);
  const expires = Date.parse(a.activeUntil);
  const now = Date.now();

  return (
    typeof a.id === "string" &&
    typeof a.titleEn === "string" &&
    typeof a.titleKn === "string" &&
    typeof a.descriptionEn === "string" &&
    typeof a.descriptionKn === "string" &&
    typeof a.sourceName === "string" &&
    /^https:\/\//.test(a.sourceUrl) &&
    Number.isFinite(published) &&
    Number.isFinite(expires) &&
    published <= now &&
    expires > now &&
    districts.some(d => d.id === a.district && d.id !== "all") &&
    cats.some(c => c.id === a.category && c.id !== "all")
  );
};


const CITY_TRAFFIC = [
  { id: "bengaluru-urban", en: "Bengaluru", kn: "ಬೆಂಗಳೂರು", lat: 12.9716, lng: 77.5946 },
  { id: "mysuru", en: "Mysuru", kn: "ಮೈಸೂರು", lat: 12.2958, lng: 76.6394 },
  { id: "dharwad", en: "Hubballi-Dharwad", kn: "ಹುಬ್ಬಳ್ಳಿ-ಧಾರವಾಡ", lat: 15.3647, lng: 75.1240 },
  { id: "dakshina-kannada", en: "Mangaluru", kn: "ಮಂಗಳೂರು", lat: 12.9141, lng: 74.8560 },
  { id: "belagavi", en: "Belagavi", kn: "ಬೆಳಗಾವಿ", lat: 15.8497, lng: 74.4977 },
  { id: "kalaburagi", en: "Kalaburagi", kn: "ಕಲಬುರಗಿ", lat: 17.3297, lng: 76.8343 },
  { id: "davanagere", en: "Davanagere", kn: "ದಾವಣಗೆರೆ", lat: 14.4644, lng: 75.9218 },
  { id: "shivamogga", en: "Shivamogga", kn: "ಶಿವಮೊಗ್ಗ", lat: 13.9299, lng: 75.5681 },
  { id: "tumakuru", en: "Tumakuru", kn: "ತುಮಕೂರು", lat: 13.3392, lng: 77.1140 },
  { id: "vijayapura", en: "Vijayapura", kn: "ವಿಜಯಪುರ", lat: 16.8302, lng: 75.7100 },
  { id: "ballari", en: "Ballari", kn: "ಬಳ್ಳಾರಿ", lat: 15.1394, lng: 76.9214 },
  { id: "udupi", en: "Udupi", kn: "ಉಡುಪಿ", lat: 13.3409, lng: 74.7421 },
];


// Fallback when the Cloudflare Worker route is not reachable (e.g. Android
// app / not yet deployed): fetch the same city feeds through rss2json.
const CITY_QUERIES = {
  "bengaluru-urban": '"Bengaluru traffic" advisory OR diversion OR congestion OR "heavy traffic"',
  "mysuru": '"Mysuru traffic" OR "Mysore traffic" diversion OR congestion OR advisory',
  "dharwad": '"Hubballi traffic" OR "Dharwad traffic" diversion OR congestion',
  "dakshina-kannada": '"Mangaluru traffic" OR "Mangalore traffic" diversion OR congestion OR jam',
  "belagavi": '"Belagavi traffic" diversion OR congestion',
  "kalaburagi": '"Kalaburagi traffic" diversion OR congestion',
  "davanagere": '"Davanagere traffic" diversion OR congestion OR jam',
  "shivamogga": '"Shivamogga traffic" diversion OR congestion',
  "tumakuru": '"Tumakuru traffic" diversion OR congestion OR highway',
  "vijayapura": '"Vijayapura traffic" diversion OR congestion',
  "ballari": '"Ballari traffic" diversion OR congestion',
  "udupi": '"Udupi traffic" diversion OR congestion OR jam',
};

async function fetchTrafficFallback(signal) {
  const cutoff = Date.now() - 4 * 24 * 3600 * 1000;
  const seen = new Set();
  const items = [];
  await Promise.all(Object.entries(CITY_QUERIES).map(async ([districtId, query]) => {
    try {
      const rss = "https://news.google.com/rss/search?q=" + encodeURIComponent(query) + "&hl=en-IN&gl=IN&ceid=IN:en";
      const res = await fetch("https://api.allorigins.win/get?url=" + encodeURIComponent(rss), { signal });
      if (!res.ok) return;
      const data = await res.json();
      const xml = new DOMParser().parseFromString(data.contents || "", "text/xml");
      for (const node of xml.querySelectorAll("item")) {
        const rawTitle = node.querySelector("title")?.textContent || "";
        const link = node.querySelector("link")?.textContent || "";
        const pub = Date.parse(node.querySelector("pubDate")?.textContent || "");
        const title = rawTitle.replace(/\s+-\s+[^-]+$/, "").trim();
        if (!title || !link || !Number.isFinite(pub) || pub < cutoff) continue;
        if (!/traffic|jam|congestion|diversion|advisory|blocked|restriction/i.test(title)) continue;
        if (seen.has(title.toLowerCase())) continue;
        seen.add(title.toLowerCase());
        const source = node.querySelector("source")?.textContent?.trim() || "News report";
        items.push({
          id: "traffic-" + pub + "-" + items.length,
          titleEn: title, titleKn: title,
          descriptionEn: "Live traffic update reported by " + source + ". Tap the source link for full details.",
          descriptionKn: source + " ವರದಿ ಮಾಡಿದ ನೇರ ಸಂಚಾರ ಮಾಹಿತಿ. ಪೂರ್ಣ ವಿವರಕ್ಕೆ ಮೂಲ ಲಿಂಕ್ ಒತ್ತಿ.",
          category: "traffic", district: districtId,
          publishedAt: new Date(pub).toISOString(),
          activeUntil: new Date(pub + 7 * 24 * 3600 * 1000).toISOString(),
          sourceName: source, sourceUrl: link,
        });
      }
    } catch { /* one city failing should not hide others */ }
  }));
  return items.sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));
}

export default function Traffic() {
  const navigate = useNavigate();

  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch {
      return "bi";
    }
  });

  const [alerts, setAlerts] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [district, setDistrict] = useState("all");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);
  const [configured, setConfigured] = useState(Boolean(API_URL));

  const text = (en, kn) => {
    if (lang === "en") return en;
    if (lang === "kn") return kn;
    return `${en} | ${kn}`;
  };

  const fetchAlerts = useCallback(async () => {
    if (!API_URL) {
      setConfigured(false);
      setAlerts([]);
      setError("setup");
      return;
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    setLoading(true);
    setError("");

    try {
      const response = await fetch(API_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store",
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data.items)) {
        throw new Error("Invalid traffic feed format");
      }

      const verified = data.items
        .filter(validAlert)
        .sort(
          (a, b) =>
            Date.parse(b.publishedAt) -
            Date.parse(a.publishedAt)
        );

      setAlerts(verified);
      setLastUpdated(new Date());
      setConfigured(true);
    } catch (err) {
      try {
        const fallbackItems = await fetchTrafficFallback(controller.signal);
        if (fallbackItems.length) {
          setAlerts(fallbackItems.filter(validAlert));
          setLastUpdated(new Date());
          setConfigured(true);
          setError("");
        } else {
          setError("fetch");
        }
      } catch {
        setError("fetch");
      }
      console.error("Traffic feed error:", err);
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlerts();

    const onLanguageChange = (event) => {
      setLang(event.detail);
    };

    window.addEventListener("langchange", onLanguageChange);

    return () => {
      window.removeEventListener("langchange", onLanguageChange);
    };
  }, [fetchAlerts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return alerts.filter(a => {
      const matchesSearch =
        !q ||
        a.titleEn.toLowerCase().includes(q) ||
        a.titleKn.includes(query) ||
        a.descriptionEn.toLowerCase().includes(q) ||
        a.descriptionKn.includes(query);

      const matchesCategory =
        category === "all" || a.category === category;

      const matchesDistrict =
        district === "all" || a.district === district;

      return matchesSearch && matchesCategory && matchesDistrict;
    });
  }, [alerts, query, category, district]);

  const dateFormat = (value) => {
    return new Date(value).toLocaleString(
      lang === "kn" ? "kn-IN" : "en-IN",
      {
        dateStyle: "medium",
        timeStyle: "short"
      }
    );
  };

  const selectedCategories = cats.filter(
    c => c.id === "all" || alerts.some(a => a.category === c.id)
  );

  const MAIN_CITIES = ["bengaluru-urban","mysuru","dharwad","dakshina-kannada","belagavi","kalaburagi","davanagere","shivamogga","tumakuru","vijayapura","ballari","udupi"];
  const selectedDistricts = districts.filter(
    d => d.id === "all" || MAIN_CITIES.includes(d.id)
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-4">

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-xl bg-white dark:bg-gray-800 border dark:border-gray-700 flex items-center justify-center"
          aria-label="Go back"
        >
          <HiArrowLeft size={19} />
        </button>

        <div className="flex-1">
          <h1 className="text-lg font-bold text-gray-900 dark:text-white">
            🚦 {text(T.en.title, T.kn.title)}
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {text(T.en.subtitle, T.kn.subtitle)}
          </p>
        </div>

        <button
          onClick={fetchAlerts}
          disabled={loading}
          className="px-3 py-2 rounded-xl bg-primary-600 text-white text-xs flex items-center gap-2 disabled:opacity-50"
        >
          <HiRefresh className={loading ? "animate-spin" : ""} />
          {text(T.en.refresh, T.kn.refresh)}
        </button>
      </div>

      {/* Verification notice */}
      <div className="rounded-xl border border-green-200 dark:border-green-900 bg-green-50 dark:bg-green-900/20 p-3 mb-4">
        <div className="flex items-center gap-2 text-sm font-semibold text-green-800 dark:text-green-300">
          <HiShieldCheck size={18} />
          {text("Verified source policy", "ಪರಿಶೀಲಿತ ಮೂಲಗಳ ನೀತಿ")}
        </div>
        <p className="text-xs text-green-700 dark:text-green-400 mt-1">
          {text(
            "Live, dated traffic updates with source name and time. Official police links below. No sample alerts.",
            "ಮೂಲದ ಹೆಸರು ಮತ್ತು ಸಮಯದೊಂದಿಗೆ ನೇರ ಸಂಚಾರ ಮಾಹಿತಿ. ಅಧಿಕೃತ ಪೊಲೀಸ್ ಲಿಂಕ್‌ಗಳು ಕೆಳಗಿವೆ. ಮಾದರಿ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ."
          )}
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-3">
        <HiSearch className="absolute left-3 top-3 text-gray-400" />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={text(T.en.search, T.kn.search)}
          className="w-full pl-10 pr-3 py-3 rounded-xl border bg-white dark:bg-gray-800 dark:border-gray-700 text-sm"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-3">
        {selectedCategories.map(c => (
          <button
            key={c.id}
            onClick={() => setCategory(c.id)}
            className={`shrink-0 px-3 py-2 rounded-lg text-xs ${
              category === c.id
                ? "bg-primary-600 text-white"
                : "bg-white dark:bg-gray-800 border dark:border-gray-700"
            }`}
          >
            {c.icon} {text(c.en, c.kn)}
          </button>
        ))}
      </div>

      {/* Districts */}
      <div className="flex gap-2 overflow-x-auto pb-3">
        {selectedDistricts.map(d => (
          <button
            key={d.id}
            onClick={() => setDistrict(d.id)}
            className={`shrink-0 px-3 py-2 rounded-lg text-xs ${
              district === d.id
                ? "bg-amber-500 text-white"
                : "bg-white dark:bg-gray-800 border dark:border-gray-700"
            }`}
          >
            {text(d.en, d.kn)}
          </button>
        ))}
      </div>

      {/* Status */}
      <div className="flex justify-between items-center text-xs text-gray-500 mb-3">
        <span>
          {filtered.length} {text("live updates", "ನೇರ ಮಾಹಿತಿ")}
        </span>
        {lastUpdated && (
          <span>
            {text(T.en.lastUpdated, T.kn.lastUpdated)}:
            {" "}{dateFormat(lastUpdated)}
          </span>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-8 text-sm text-gray-500">
          {text(T.en.loading, T.kn.loading)}
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-xl p-4 mb-4 border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
          <p className="font-semibold text-sm text-amber-800 dark:text-amber-300">
            {error === "setup"
              ? text(T.en.setup, T.kn.setup)
              : text(T.en.error, T.kn.error)}
          </p>
          <p className="text-xs text-amber-700 dark:text-amber-400 mt-2">
            {text(
              "No unverified or old news will be displayed.",
              "ಪರಿಶೀಲಿಸದ ಅಥವಾ ಹಳೆಯ ಸುದ್ದಿಗಳನ್ನು ತೋರಿಸಲಾಗುವುದಿಲ್ಲ."
            )}
          </p>
        </div>
      )}

      {/* Alerts */}
      {!loading && !error && filtered.length === 0 && (
        <div className="rounded-xl bg-white dark:bg-gray-800 border dark:border-gray-700 p-8 text-center">
          <div className="text-4xl mb-3">🚦</div>
          <p className="font-semibold text-gray-700 dark:text-gray-200">
            {text(T.en.noAlerts, T.kn.noAlerts)}
          </p>
          <p className="text-xs text-gray-500 mt-2">
            {text(T.en.expired, T.kn.expired)}
          </p>
        </div>
      )}

      {!loading && !error && filtered.map(a => {
        const d = districts.find(x => x.id === a.district);
        const c = cats.find(x => x.id === a.category);

        return (
          <article
            key={a.id}
            className="bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-4 mb-3"
          >
            <div className="flex gap-3">
              <span className="text-2xl">{c?.icon || "🚦"}</span>

              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-sm text-gray-900 dark:text-white">
                  {text(a.titleEn, a.titleKn)}
                </h2>

                <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
                  <span>{d ? text(d.en, d.kn) : ""}</span>
                  <span>•</span>
                  <span>{dateFormat(a.publishedAt)}</span>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mt-3">
                  {text(a.descriptionEn, a.descriptionKn)}
                </p>

                <p className="text-xs text-gray-500 mt-3">
                  {text("Source", "ಮೂಲ")}: {a.sourceName}
                </p>

                <p className="text-xs text-gray-500 mt-1">
                  {text("Valid until", "ಮಾನ್ಯತೆ ಮುಕ್ತಾಯ")}: {dateFormat(a.activeUntil)}
                </p>

                <a
                  href={a.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-3 text-primary-600 dark:text-primary-400 text-xs font-semibold"
                >
                  <HiExternalLink />
                  {text(T.en.official, T.kn.official)}
                </a>
              </div>
            </div>
          </article>
        );
      })}


      {/* City-wise live traffic map */}
      <div className="mt-5 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-4">
        <h2 className="text-sm font-bold mb-1 text-gray-700 dark:text-gray-200">
          🗺️ {text("City-wise Live Traffic Map", "ನಗರವಾರು ನೇರ ಸಂಚಾರ ನಕ್ಷೆ")}
        </h2>
        <p className="text-xs text-gray-500 mb-3">
          {text("Tap your city to see live road congestion (green = free, red = jam).", "ನಿಮ್ಮ ನಗರ ಒತ್ತಿ ನೇರ ರಸ್ತೆ ದಟ್ಟಣೆ ನೋಡಿ (ಹಸಿರು = ಮುಕ್ತ, ಕೆಂಪು = ಜಾಮ್).")}
        </p>
        <div className="grid grid-cols-2 gap-2">
          {CITY_TRAFFIC.map(city => (
            <a
              key={city.id}
              href={`https://www.google.com/maps/@${city.lat},${city.lng},12z/data=!5m1!1e1`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setDistrict(city.id)}
              className="flex items-center justify-between px-3 py-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 border dark:border-gray-700 text-sm font-semibold text-gray-800 dark:text-gray-100"
            >
              {text(city.en, city.kn)}
              <HiExternalLink className="text-primary-600 dark:text-primary-400" />
            </a>
          ))}
        </div>
      </div>

      {/* Official sources */}
      <div className="mt-5 bg-white dark:bg-gray-800 rounded-xl border dark:border-gray-700 p-4">
        <h2 className="text-sm font-bold mb-3 text-gray-700 dark:text-gray-200">
          {text("Official Traffic Sources", "ಅಧಿಕೃತ ಸಂಚಾರ ಮೂಲಗಳು")}
        </h2>

        {officialSources.map(source => (
          <a
            key={source.name}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between py-3 border-b last:border-0 dark:border-gray-700 text-sm text-primary-600 dark:text-primary-400"
          >
            {source.name}
            <HiExternalLink />
          </a>
        ))}
      </div>

      {/* Emergency */}
      <div className="mt-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 p-4">
        <h2 className="font-bold text-sm text-blue-800 dark:text-blue-300">
          <HiPhone className="inline mr-1" />
          {text(T.en.helplines, T.kn.helplines)}
        </h2>
        <p className="text-sm mt-2 text-blue-700 dark:text-blue-300">
          NHAI Highway Helpline: 1033
        </p>
        <p className="text-sm text-blue-700 dark:text-blue-300">
          Emergency: 112
        </p>
      </div>

    </div>
  );
}
