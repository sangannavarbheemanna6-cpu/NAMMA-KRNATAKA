import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft,
  HiSearch,
  HiLocationMarker,
  HiRefresh,
  HiExternalLink,
  HiChevronDown,
  HiCurrencyRupee,
  HiExclamationCircle,
  HiClock,
  HiFilter,
} from "react-icons/hi";

import {
  GROUPS,
  CATEGORY_ITEMS,
  CATEGORY_SOURCES,
  fetchAllPriceCategories,
  getUserCoordinates,
  getDistanceKm,
} from "../data/FormerData";

const translations = {
  en: {
    title: "Market Prices",
    subtitle: "Live prices from available data sources",
    search: "Search items or markets...",
    all: "All Categories",
    location: "Use My Location",
    locating: "Finding location...",
    refresh: "Refresh",
    latest: "Latest",
    low: "Lowest Price",
    high: "Highest Price",
    allItems: "All Items",
    allMarkets: "All Markets",
    loading: "Loading market prices...",
    noData: "No price data available",
    noDataText: "Price data will appear when a configured data source is available.",
    date: "Updated",
    source: "Source",
    unit: "Unit",
    min: "Min",
    max: "Max",
    modal: "Modal",
    distance: "Distance",
    error: "Unable to load price data. Please try again.",
    locationError: "Unable to access your location.",
    note: "Only data received from configured sources is displayed. No sample prices are used.",
    available: "Available records",
    unavailable: "Unavailable",
    notConfigured: "Source not configured",
    allLocations: "All locations",
  },
  kn: {
    title: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳು",
    subtitle: "ಲಭ್ಯವಿರುವ ಮೂಲಗಳಿಂದ ನೈಜ ಬೆಲೆ ಮಾಹಿತಿ",
    search: "ವಸ್ತು ಅಥವಾ ಮಾರುಕಟ್ಟೆ ಹುಡುಕಿ...",
    all: "ಎಲ್ಲಾ ವಿಭಾಗಗಳು",
    location: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    locating: "ಸ್ಥಳ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    refresh: "ಮತ್ತೆ ಪಡೆಯಿರಿ",
    latest: "ಇತ್ತೀಚಿನವು",
    low: "ಕಡಿಮೆ ಬೆಲೆ",
    high: "ಹೆಚ್ಚಿನ ಬೆಲೆ",
    allItems: "ಎಲ್ಲಾ ವಸ್ತುಗಳು",
    allMarkets: "ಎಲ್ಲಾ ಮಾರುಕಟ್ಟೆಗಳು",
    loading: "ಮಾರುಕಟ್ಟೆ ಬೆಲೆಗಳನ್ನು ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
    noData: "ಬೆಲೆ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
    noDataText: "ಮೂಲಗಳಿಂದ ಮಾಹಿತಿ ಲಭ್ಯವಾದಾಗ ಇಲ್ಲಿ ಬೆಲೆಗಳು ಕಾಣಿಸುತ್ತವೆ.",
    date: "ನವೀಕರಣ",
    source: "ಮೂಲ",
    unit: "ಘಟಕ",
    min: "ಕನಿಷ್ಠ",
    max: "ಗರಿಷ್ಠ",
    modal: "ಮಾದರಿ",
    distance: "ದೂರ",
    error: "ಬೆಲೆ ಮಾಹಿತಿ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    locationError: "ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.",
    note: "ಸಂರಚಿಸಿದ ಮೂಲಗಳಿಂದ ಬಂದ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ. ಮಾದರಿ ಬೆಲೆಗಳನ್ನು ಬಳಸುವುದಿಲ್ಲ.",
    available: "ಲಭ್ಯವಿರುವ ದಾಖಲೆಗಳು",
    unavailable: "ಲಭ್ಯವಿಲ್ಲ",
    notConfigured: "ಮೂಲ ಸಂರಚಿಸಿಲ್ಲ",
    allLocations: "ಎಲ್ಲಾ ಸ್ಥಳಗಳು",
  },
};

const getCategoryId = (group) =>
  String(group?.id ?? group?.key ?? group?.value ?? group?.category ?? "");

const getCategoryName = (group, kn) =>
  kn
    ? group?.kn ?? group?.knName ?? group?.nameKn ?? group?.labelKn ?? group?.name ?? getCategoryId(group)
    : group?.en ?? group?.enName ?? group?.nameEn ?? group?.label ?? group?.name ?? getCategoryId(group);

const getRecordCategory = (record) =>
  String(record?.category ?? record?.group ?? record?.categoryId ?? "");

const formatPrice = (value) => {
  if (value === null || value === undefined || value === "") return "—";
  const number = Number(value);
  return Number.isFinite(number)
    ? `₹${number.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`
    : String(value);
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString("en-IN");
};

export default function MarketPrices() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch {
      return "bi";
    }
  });

  useEffect(() => { const h = (e) => setLanguage(e.detail); window.addEventListener("langchange", h); return () => window.removeEventListener("langchange", h); }, []);
  const KN_ITEMS = {'Black pepper': 'ಕರಿ ಮೆಣಸು', 'Arecanut(Betelnut/Supari)': 'ಅಡಿಕೆ', 'Apple': 'ಸೇಬು', 'Banana': 'ಬಾಳೆಹಣ್ಣು', 'Beans': 'ಹುರುಳಿಕಾಯಿ', 'Beetroot': 'ಬೀಟ್\u200cರೂಟ್', 'Brinjal': 'ಬದನೆಕಾಯಿ', 'Cabbage': 'ಎಲೆಕೋಸು', 'Capsicum': 'ದೊಣ್ಣೆ ಮೆಣಸಿನಕಾಯಿ', 'Carrot': 'ಕ್ಯಾರೆಟ್', 'Cauliflower': 'ಹೂಕೋಸು', 'Coconut': 'ತೆಂಗಿನಕಾಯಿ', 'Copra': 'ಕೊಬ್ಬರಿ', 'Cotton': 'ಹತ್ತಿ', 'Dry Chillies': 'ಒಣ ಮೆಣಸಿನಕಾಯಿ', 'Garlic': 'ಬೆಳ್ಳುಳ್ಳಿ', 'Ginger(Green)': 'ಹಸಿ ಶುಂಠಿ', 'Grapes': 'ದ್ರಾಕ್ಷಿ', 'Green Chilli': 'ಹಸಿ ಮೆಣಸಿನಕಾಯಿ', 'Green Peas': 'ಹಸಿ ಬಟಾಣಿ', 'Groundnut': 'ಕಡಲೆಕಾಯಿ', 'Ground Nut Seed': 'ಕಡಲೆಕಾಯಿ ಬೀಜ', 'Gur(Jaggery)': 'ಬೆಲ್ಲ', 'Jowar(Sorghum)': 'ಜೋಳ', 'Ladies Finger': 'ಬೆಂಡೆಕಾಯಿ', 'Lime': 'ನಿಂಬೆಹಣ್ಣು', 'Maize': 'ಮೆಕ್ಕೆಜೋಳ', 'Onion': 'ಈರುಳ್ಳಿ', 'Paddy(Common)': 'ಭತ್ತ', 'Pineapple': 'ಅನಾನಸ್', 'Potato': 'ಆಲೂಗಡ್ಡೆ', 'Raddish': 'ಮೂಲಂಗಿ', 'Ragi(Finger Millet)': 'ರಾಗಿ', 'Rice': 'ಅಕ್ಕಿ', 'Soyabean': 'ಸೋಯಾಬೀನ್', 'Sunflower/Sunflower Seed': 'ಸೂರ್ಯಕಾಂತಿ', 'Sweet Potato': 'ಗೆಣಸು', 'Tomato': 'ಟೊಮೆಟೊ', 'Bajra(Pearl Millet/Cumbu)': 'ಸಜ್ಜೆ', 'Bengal Gram(Gram)(Whole)': 'ಕಡಲೆ', 'Bengal Gram Dal(Chana Dal)': 'ಕಡಲೆ ಬೇಳೆ', 'Bitter gourd': 'ಹಾಗಲಕಾಯಿ', 'Black Gram(Urd Beans)(Whole)': 'ಉದ್ದು', 'Black Gram Dal(Urd Dal)': 'ಉದ್ದಿನ ಬೇಳೆ', 'Bunch Beans': 'ಚವಳಿಕಾಯಿ', 'Chikoos(Sapota)': 'ಸಪೋಟಾ', 'Cowpea(Lobia/Karamani)': 'ಅಲಸಂದೆ', 'Cucumbar(Kheera)': 'ಸೌತೆಕಾಯಿ', 'Foxtail Millet(Navane)': 'ನವಣೆ', 'Green Gram(Moong)(Whole)': 'ಹೆಸರು', 'Kulthi(Horse Gram)': 'ಹುರುಳಿ', 'Red gram/Arhar/Tur(whole)': 'ತೊಗರಿ', 'Red gram split/Arhar dal/Tur dal': 'ತೊಗರಿ ಬೇಳೆ', 'Ridgeguard(Tori)': 'ಹೀರೆಕಾಯಿ', 'Safflower': 'ಕುಸುಬೆ', 'Tender Coconut': 'ಎಳನೀರು', 'Wheat': 'ಗೋಧಿ', 'Turmeric': 'ಅರಿಶಿನ', 'Sugar': 'ಸಕ್ಕರೆ', 'Mango': 'ಮಾವು', 'Papaya': 'ಪಪ್ಪಾಯಿ', 'Orange': 'ಕಿತ್ತಳೆ', 'Lemon': 'ನಿಂಬೆ', 'Gold 24K': 'ಚಿನ್ನ 24K', 'Gold 22K': 'ಚಿನ್ನ 22K', 'Gold 18K': 'ಚಿನ್ನ 18K', 'Silver': 'ಬೆಳ್ಳಿ', 'Platinum': 'ಪ್ಲಾಟಿನಂ', 'Petrol': 'ಪೆಟ್ರೋಲ್', 'Diesel': 'ಡೀಸೆಲ್', 'Copper': 'ತಾಮ್ರ', 'Sheep': 'ಕುರಿ', 'Goat': 'ಮೇಕೆ', 'Bull': 'ಗೂಳಿ', 'Ox': 'ಎತ್ತು', 'Ram': 'ಟಗರು'};
  const itemName = (name) => language === "kn" ? (KN_ITEMS[name] || name) : language === "bi" && KN_ITEMS[name] ? name + " | " + KN_ITEMS[name] : name;
  const kn = language === "kn" || language === "bi";
  const t = translations[kn ? "kn" : "en"];

  const [records, setRecords] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [favOnly, setFavOnly] = useState(false);
  const [favs, setFavs] = useState(() => { try { return JSON.parse(localStorage.getItem("nk_fav_crops") || "[]"); } catch { return []; } });
  const toggleFav = (item) => setFavs((prev) => { const next = prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]; try { localStorage.setItem("nk_fav_crops", JSON.stringify(next)); } catch {} return next; });
  const [category, setCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState("all");
  const [selectedMarket, setSelectedMarket] = useState("all");
  const [sort, setSort] = useState("latest");
  const [nearby, setNearby] = useState(false);
  const [locating, setLocating] = useState(false);
  const [coordinates, setCoordinates] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await fetchAllPriceCategories();

      setRecords(Array.isArray(result?.records) ? result.records : []);
      setStatuses(result?.statuses || {});
    } catch (err) {
      console.error("Market prices loading error:", err);
      setError(t.error);
    } finally {
      setLoading(false);
    }
  }, [t.error]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const markets = useMemo(() => {
    return [...new Set(
      records
        .map((r) => r.market ?? r.marketName ?? r.location ?? r.district)
        .filter(Boolean)
    )].sort((a, b) => String(a).localeCompare(String(b)));
  }, [records]);

  const items = useMemo(() => {
    if (category === "all") {
      return [...new Set(records.map((r) => r.item).filter(Boolean))].sort();
    }

    const configured = CATEGORY_ITEMS?.[category];

    if (Array.isArray(configured)) {
      return configured.map((item) =>
        typeof item === "string" ? item : item?.name ?? item?.en ?? item?.label
      ).filter(Boolean);
    }

    return [...new Set(
      records
        .filter((r) => getRecordCategory(r) === category)
        .map((r) => r.item)
        .filter(Boolean)
    )].sort();
  }, [records, category]);

  const filteredRecords = useMemo(() => {
    let result = [...records];

    if (category !== "all") {
      result = result.filter((r) => getRecordCategory(r) === category);
    }

    if (selectedItem !== "all") {
      result = result.filter((r) => r.item === selectedItem);
    }

    if (selectedMarket !== "all") {
      result = result.filter(
        (r) =>
          (r.market ?? r.marketName ?? r.location ?? r.district) === selectedMarket
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter((r) =>
        [
          r.item,
          r.market,
          r.marketName,
          r.location,
          r.district,
          r.state,
          r.source,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(query))
      );
    }

    if (nearby && coordinates) {
      result = result
        .map((r) => ({
          ...r,
          _distance:
            r.latitude != null && r.longitude != null
              ? getDistanceKm(
                  coordinates.latitude,
                  coordinates.longitude,
                  Number(r.latitude),
                  Number(r.longitude)
                )
              : null,
        }))
        .sort((a, b) => {
          if (a._distance == null) return 1;
          if (b._distance == null) return -1;
          return a._distance - b._distance;
        });
    } else if (sort === "low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === "high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      result.sort(
        (a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()
      );
    }

    return result;
  }, [
    records,
    category,
    selectedItem,
    selectedMarket,
    search,
    sort,
    nearby,
    coordinates,
  ]);

  const handleLocation = async () => {
    setLocating(true);

    try {
      const result = await getUserCoordinates();

      if (!result) throw new Error("Location unavailable");

      setCoordinates({
        latitude: Number(result.latitude ?? result.lat),
        longitude: Number(result.longitude ?? result.lon ?? result.lng),
      });

      setNearby(true);
    } catch (err) {
      console.error(err);
      alert(t.locationError);
    } finally {
      setLocating(false);
    }
  };

  const selectCategory = (value) => {
    setCategory(value);
    setSelectedItem("all");
    setSelectedMarket("all");
  };

  const getStatusText = (status) => {
    if (status === "not_configured") return t.notConfigured;
    if (status === "unavailable" || status === "error") return t.unavailable;
    return status?.message || status?.status || status || "";
  };

  const statusEntries = Object.entries(statuses || {});

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <div className="max-w-7xl mx-auto px-4 py-5">

        <header className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm"
            aria-label="Go back"
          >
            <HiArrowLeft size={22} />
          </button>

          <div className="flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold">{t.title}</h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              {t.subtitle}
            </p>
          </div>

          <button
            onClick={loadData}
            disabled={loading}
            className="p-3 rounded-xl bg-green-700 text-white disabled:opacity-50"
            aria-label={t.refresh}
          >
            <HiRefresh size={20} className={loading ? "animate-spin" : ""} />
          </button>
        </header>

        <section className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t.available}</p>
            <p className="text-2xl font-bold mt-1">{records.length}</p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t.all}</p>
            <p className="text-2xl font-bold mt-1">{GROUPS.length}</p>
          </div>

          <button
            onClick={handleLocation}
            disabled={locating}
            className="rounded-2xl bg-green-700 text-white p-4 flex items-center justify-center gap-2 text-sm font-semibold disabled:opacity-60"
          >
            <HiLocationMarker size={20} />
            <span>{locating ? t.locating : t.location}</span>
          </button>
        </section>

        <div className="relative mb-4">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.search}
            className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-green-600"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-3 mb-3">
          <button
            onClick={() => selectCategory("all")}
            className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
              category === "all"
                ? "bg-green-700 text-white"
                : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
            }`}
          >
            {t.all}
          </button>

          {GROUPS.map((group, index) => {
            const id = getCategoryId(group);
            return (
              <button
                key={id || index}
                onClick={() => selectCategory(id)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                  category === id
                    ? "bg-green-700 text-white"
                    : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300"
                }`}
              >
                {getCategoryName(group, kn)}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <label className="relative">
            <span className="sr-only">{t.allItems}</span>
            <select
              value={selectedItem}
              onChange={(e) => setSelectedItem(e.target.value)}
              className="w-full appearance-none rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 pr-9 text-sm"
            >
              <option value="all">{t.allItems}</option>
              {items.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
            <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </label>

          <label className="relative">
            <span className="sr-only">{t.allMarkets}</span>
            <select
              value={selectedMarket}
              onChange={(e) => setSelectedMarket(e.target.value)}
              className="w-full appearance-none rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 pr-9 text-sm"
            >
              <option value="all">{t.allMarkets}</option>
              {markets.map((market) => (
                <option key={market} value={market}>{market}</option>
              ))}
            </select>
            <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </label>

          <label className="relative">
            <span className="sr-only">Sort prices</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="w-full appearance-none rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3 pr-9 text-sm"
            >
              <option value="latest">{t.latest}</option>
              <option value="low">{t.low}</option>
              <option value="high">{t.high}</option>
            </select>
            <HiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </label>
        </div>

        {nearby && (
          <div className="flex items-center justify-between rounded-xl bg-green-50 dark:bg-green-950/40 p-3 mb-4 text-sm">
            <span className="flex items-center gap-2 text-green-800 dark:text-green-300">
              <HiLocationMarker />
              {t.location}
            </span>
            <button
              onClick={() => {
                setNearby(false);
                setCoordinates(null);
              }}
              className="font-semibold text-green-800 dark:text-green-300"
            >
              ✕
            </button>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 p-4 mb-4 flex gap-2">
            <HiExclamationCircle size={20} />
            <span>{error}</span>
          </div>
        )}

        {loading ? (
          <div className="py-16 text-center text-slate-500">
            <HiRefresh className="animate-spin mx-auto mb-3" size={30} />
            {t.loading}
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-8 text-center shadow-sm">
            <HiCurrencyRupee className="mx-auto mb-3 text-slate-400" size={42} />
            <h2 className="font-bold text-lg">{t.noData}</h2>
            <p className="text-sm text-slate-500 mt-2">{t.noDataText}</p>
            <button
              onClick={loadData}
              className="mt-4 px-5 py-2 rounded-xl bg-green-700 text-white"
            >
              {t.refresh}
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-slate-500">{filteredRecords.length} {t.available}</p>
              <button type="button" onClick={() => setFavOnly(!favOnly)} className={"px-3 py-1.5 rounded-full text-xs font-bold border " + (favOnly ? "bg-yellow-400 text-black border-yellow-400" : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700")}>⭐ {language === "kn" ? "ನನ್ನ ಬೆಳೆಗಳು" : "My Crops"} ({favs.length})</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {(favOnly ? filteredRecords.filter((r) => favs.includes(r.item)) : filteredRecords).map((record, index) => (
                <article
                  key={`${record.item}-${record.market}-${record.date}-${index}`}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 shadow-sm"
                >
                  <div className="flex justify-between items-start gap-3">
                    <div className="min-w-0">
                      <h3 className="font-bold text-base break-words">
                        {itemName(record.item) || "—"}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1">
                        {record.market || record.marketName || record.location || record.district || t.allLocations}
                      </p>
                    </div>
                    <span className="flex items-center gap-2 shrink-0">
                      <button type="button" onClick={() => toggleFav(record.item)} className="text-xl" title="Favourite">{favs.includes(record.item) ? "⭐" : "☆"}</button>
                      <span className="rounded-lg bg-green-50 dark:bg-green-950/40 text-green-800 dark:text-green-300 px-3 py-1 text-xs">{["Sheep","Goat","Bull","Ox","Ram"].includes(record.item) ? (language === "kn" ? "₹/ಪ್ರಾಣಿ" : "₹/animal") : (record.unit || "—")}</span>
                    </span>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs text-slate-500">{t.modal}</p>
                    <p className="text-3xl font-bold text-green-700 dark:text-green-400 mt-1">
                      {formatPrice(record.modal ?? record.price)}
                    </p>
                  </div>

                  {(record.min || record.max) ? <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3">
                      <p className="text-xs text-slate-500">{t.min}</p>
                      <p className="font-semibold mt-1">{formatPrice(record.min)}</p>
                    </div>
                    <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-3">
                      <p className="text-xs text-slate-500">{t.max}</p>
                      <p className="font-semibold mt-1">{formatPrice(record.max)}</p>
                    </div>
                  </div> : null}

                  {nearby && record._distance != null && (
                    <p className="text-xs text-green-700 dark:text-green-400 mt-3">
                      <HiLocationMarker className="inline" /> {t.distance}: {record._distance.toFixed(1)} km
                    </p>
                  )}

                  <div className="flex justify-between items-center gap-2 border-t border-slate-100 dark:border-slate-800 mt-4 pt-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <HiClock /> {formatDate(record.date)}
                    </span>
                    {record.source && <span className="truncate">{record.source}</span>}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {statusEntries.length > 0 && (
          <section className="mt-7 rounded-2xl bg-white dark:bg-slate-900 p-4 shadow-sm">
            <h2 className="font-bold mb-3">{t.source}</h2>
            <div className="space-y-2">
              {statusEntries.map(([key, status]) => (
                <div
                  key={key}
                  className="flex justify-between items-center gap-3 text-sm border-b border-slate-100 dark:border-slate-800 last:border-0 pb-2 last:pb-0"
                >
                  <span className="capitalize">{key.replaceAll("_", " ")}</span>
                  <span className="text-xs text-slate-500 text-right">
                    {getStatusText(status)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="mt-5 rounded-xl bg-blue-50 dark:bg-blue-950/30 p-4 text-xs text-blue-800 dark:text-blue-300">
          {t.note}
        </section>

        {CATEGORY_SOURCES && (
          <section className="mt-5">
            <h2 className="font-bold mb-3">{t.source}</h2>
            <div className="flex flex-wrap gap-2">
              {Object.entries(CATEGORY_SOURCES).map(([key, value]) => {
                const url = typeof value === "string" ? value : value?.url;
                const label = typeof value === "string" ? key : value?.name || key;

                return url ? (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs"
                  >
                    {label} <HiExternalLink />
                  </a>
                ) : null;
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
