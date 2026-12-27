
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
      setError("fetch");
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

  const selectedDistricts = districts.filter(
    d => d.id === "all" || alerts.some(a => a.district === d.id)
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
