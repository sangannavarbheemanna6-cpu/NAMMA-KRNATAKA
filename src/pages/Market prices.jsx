
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft,
  HiLocationMarker,
  HiSearch,
  HiRefresh,
  HiExternalLink,
  HiX,
} from "react-icons/hi";

import {
  GROUPS,
  CATEGORY_ITEMS,
  CATEGORY_SOURCES,
  fetchAllPriceCategories,
  getUserCoordinates,
  getDistanceKm,
} from "../data/FormerData";

const WORDS = {
  en: {
    title: "Karnataka Price Hub",
    subtitle: "Daily prices across essential categories",
    search: "Search item, crop or market...",
    all: "All Categories",
    item: "All Items",
    market: "All Markets / Locations",
    latest: "Latest Date",
    low: "Price: Low to High",
    high: "Price: High to Low",
    location: "Use My Location",
    locating: "Getting location...",
    nearby: "Nearby markets",
    price: "Price",
    min: "Min",
    max: "Max",
    modal: "Modal",
    date: "Date",
    unit: "Unit",
    source: "Data Sources",
    loading: "Checking available price data...",
    retry: "Refresh Data",
    clear: "Clear Filters",
    noData: "No real price records available for this selection.",
    notConfigured: "Data connection not configured",
    unavailable: "Source temporarily unavailable",
    invalid: "Source returned invalid data",
    note: "Prices are displayed only when verified source data is received. Rates may vary by location, quality, grade and date.",
    records: "records",
    distance: "Distance",
  },
  kn: {
    title: "ಕರ್ನಾಟಕ ಬೆಲೆ ಕೇಂದ್ರ",
    subtitle: "ದಿನನಿತ್ಯದ ಅಗತ್ಯ ವಸ್ತುಗಳ ಬೆಲೆಗಳು",
    search: "ವಸ್ತು, ಬೆಳೆ ಅಥವಾ ಮಾರುಕಟ್ಟೆ ಹುಡುಕಿ...",
    all: "ಎಲ್ಲಾ ವಿಭಾಗಗಳು",
    item: "ಎಲ್ಲಾ ವಸ್ತುಗಳು",
    market: "ಎಲ್ಲಾ ಮಾರುಕಟ್ಟೆಗಳು / ಸ್ಥಳಗಳು",
    latest: "ಇತ್ತೀಚಿನ ದಿನಾಂಕ",
    low: "ಕಡಿಮೆ ಬೆಲೆಯಿಂದ ಹೆಚ್ಚು ಬೆಲೆಗೆ",
    high: "ಹೆಚ್ಚು ಬೆಲೆಯಿಂದ ಕಡಿಮೆ ಬೆಲೆಗೆ",
    location: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    locating: "ಸ್ಥಳ ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    nearby: "ಹತ್ತಿರದ ಮಾರುಕಟ್ಟೆಗಳು",
    price: "ಬೆಲೆ",
    min: "ಕನಿಷ್ಠ",
    max: "ಗರಿಷ್ಠ",
    modal: "ಮಾದರಿ",
    date: "ದಿನಾಂಕ",
    unit: "ಘಟಕ",
    source: "ಡೇಟಾ ಮೂಲಗಳು",
    loading: "ಲಭ್ಯವಿರುವ ಬೆಲೆ ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    retry: "ಮಾಹಿತಿ ಮರುಲೋಡ್",
    clear: "ಫಿಲ್ಟರ್ ತೆಗೆದುಹಾಕಿ",
    noData: "ಈ ಆಯ್ಕೆಗೆ ನಿಜವಾದ ಬೆಲೆ ದಾಖಲೆಗಳು ಲಭ್ಯವಿಲ್ಲ.",
    notConfigured: "ಡೇಟಾ ಸಂಪರ್ಕ ಇನ್ನೂ ಹೊಂದಿಸಿಲ್ಲ",
    unavailable: "ಮೂಲ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ",
    invalid: "ಮೂಲದಿಂದ ಸರಿಯಾದ ಡೇಟಾ ಬಂದಿಲ್ಲ",
    note: "ಪರಿಶೀಲಿತ ಮೂಲದಿಂದ ಬಂದ ನೈಜ ಬೆಲೆಗಳನ್ನಷ್ಟೇ ತೋರಿಸಲಾಗುತ್ತದೆ. ಸ್ಥಳ, ಗುಣಮಟ್ಟ, ದರ್ಜೆ ಮತ್ತು ದಿನಾಂಕದಂತೆ ಬೆಲೆ ಬದಲಾಗಬಹುದು.",
    records: "ದಾಖಲೆಗಳು",
    distance: "ದೂರ",
  },
};

const money = (value) => {
  if (value === null || value === undefined) return "—";
  return `₹${Number(value).toLocaleString("en-IN")}`;
};

const formatDate = (value) => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function MarketPrices() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState(
    localStorage.getItem("nk_lang") || "bi"
  );

  const kn = language === "kn";
  const t = kn ? WORDS.kn : WORDS.en;

  const [activeCategory, setActiveCategory] = useState("all");
  const [records, setRecords] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedMarket, setSelectedMarket] = useState("");
  const [sort, setSort] = useState("latest");

  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [nearbyMode, setNearbyMode] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);

    try {
      const result = await fetchAllPriceCategories();

      setRecords(result.records);
      setStatuses(result.statuses);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const activeRecords = useMemo(() => {
    if (activeCategory === "all") return records;

    return records.filter(
      (record) => record.category === activeCategory
    );
  }, [records, activeCategory]);

  const items = useMemo(() => {
    const available = activeRecords.map((record) => record.item);

    const configured =
      activeCategory !== "all"
        ? CATEGORY_ITEMS[activeCategory] || []
        : [];

    return [...new Set([...configured, ...available])].sort();
  }, [activeRecords, activeCategory]);

  const markets = useMemo(() => {
    return [
      ...new Set(
        activeRecords
          .map((record) => record.market)
          .filter(Boolean)
      ),
    ].sort();
  }, [activeRecords]);

  const filteredRecords = useMemo(() => {
    let result = [...activeRecords];

    if (selectedItem) {
      result = result.filter(
        (record) => record.item === selectedItem
      );
    }

    if (selectedMarket) {
      result = result.filter(
        (record) => record.market === selectedMarket
      );
    }

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((record) =>
        [
          record.item,
          record.market,
          record.district,
          record.variety,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (nearbyMode && userLocation) {
      result.sort((a, b) => {
        const distanceA =
          a.latitude !== null && a.longitude !== null
            ? getDistanceKm(
                userLocation.latitude,
                userLocation.longitude,
                a.latitude,
                a.longitude
              )
            : Infinity;

        const distanceB =
          b.latitude !== null && b.longitude !== null
            ? getDistanceKm(
                userLocation.latitude,
                userLocation.longitude,
                b.latitude,
                b.longitude
              )
            : Infinity;

        return distanceA - distanceB;
      });
    } else if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else {
      result.sort(
        (a, b) => new Date(b.date || 0) - new Date(a.date || 0)
      );
    }

    return result;
  }, [
    activeRecords,
    selectedItem,
    selectedMarket,
    search,
    sort,
    nearbyMode,
    userLocation,
  ]);

  const useLocation = async () => {
    setLocationLoading(true);

    try {
      const location = await getUserCoordinates();
      setUserLocation(location);
      setNearbyMode(true);
      setActiveCategory("farm");
    } catch {
      alert(
        kn
          ? "ನಿಮ್ಮ ಸ್ಥಳ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. Location permission ಪರಿಶೀಲಿಸಿ."
          : "Unable to get your location. Please check location permission."
      );
    } finally {
      setLocationLoading(false);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedItem("");
    setSelectedMarket("");
    setSort("latest");
    setNearbyMode(false);
  };

  const categoryStatus = (id) => {
    const status = statuses[id];

    if (status === "success") return "available";
    if (status === "not_configured") return "notConfigured";
    if (status === "invalid") return "invalid";
    if (status === "unavailable") return "unavailable";

    return "empty";
  };

  const statusText = (id) => {
    const status = categoryStatus(id);

    if (status === "notConfigured") return t.notConfigured;
    if (status === "invalid") return t.invalid;
    if (status === "unavailable") return t.unavailable;

    return "";
  };

  const distanceFor = (record) => {
    if (
      !userLocation ||
      record.latitude === null ||
      record.longitude === null
    ) {
      return null;
    }

    const distance = getDistanceKm(
      userLocation.latitude,
      userLocation.longitude,
      record.latitude,
      record.longitude
    );

    return distance === null ? null : `${distance.toFixed(1)} km`;
  };

  const clearCategory = (id) => {
    setActiveCategory(id);
    setSelectedItem("");
    setSelectedMarket("");
    setSearch("");
    setNearbyMode(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 pb-10">
      <header className="sticky top-0 z-30 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800"
            aria-label="Go back"
          >
            <HiArrowLeft size={21} />
          </button>

          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-lg text-gray-900 dark:text-white">
              {t.title}
            </h1>
            <p className="text-xs text-gray-500">{t.subtitle}</p>
          </div>

          <button
            onClick={() => setLanguage(kn ? "en" : "kn")}
            className="px-3 py-2 rounded-xl bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 text-sm font-semibold"
          >
            {kn ? "EN" : "ಕನ್ನಡ"}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-5 space-y-5">
        <section className="rounded-2xl bg-green-800 text-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-green-100 text-sm">
                {t.subtitle}
              </p>
              <h2 className="text-xl font-bold mt-1">
                {t.title}
              </h2>
              <p className="text-xs text-green-100 mt-2">
                {records.length} {t.records}
              </p>
            </div>

            <button
              onClick={loadData}
              disabled={loading}
              className="p-3 rounded-xl bg-white/15 disabled:opacity-50"
              aria-label="Refresh data"
            >
              <HiRefresh
                size={23}
                className={loading ? "animate-spin" : ""}
              />
            </button>
          </div>
        </section>

        <section className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          <button
            onClick={() => clearCategory("all")}
            className={`rounded-xl p-3 text-left border ${
              activeCategory === "all"
                ? "bg-green-700 border-green-700 text-white"
                : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white"
            }`}
          >
            <span className="text-xl">🌐</span>
            <p className="font-semibold text-sm mt-2">{t.all}</p>
          </button>

          {GROUPS.map((group) => {
            const selected = activeCategory === group.id;

            return (
              <button
                key={group.id}
                onClick={() => clearCategory(group.id)}
                className={`rounded-xl p-3 text-left border ${
                  selected
                    ? "bg-green-700 border-green-700 text-white"
                    : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-800 dark:text-white"
                }`}
              >
                <span className="text-xl">{group.icon}</span>
                <p className="font-semibold text-sm mt-2">
                  {kn ? group.kn : group.en}
                </p>
                {statuses[group.id] === "success" && (
                  <span className="text-[10px] opacity-80">
                    {kn ? "ಡೇಟಾ ಲಭ್ಯ" : "Data available"}
                  </span>
                )}
              </button>
            );
          })}
        </section>

        <button
          onClick={useLocation}
          disabled={locationLoading}
          className="w-full flex items-center justify-center gap-2 rounded-xl border border-green-600 bg-white dark:bg-gray-900 text-green-700 dark:text-green-400 p-3 font-semibold disabled:opacity-50"
        >
          <HiLocationMarker size={20} />
          {locationLoading ? t.locating : t.location}
        </button>

        {nearbyMode && (
          <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 p-3 flex justify-between items-center text-sm">
            <span className="text-blue-800 dark:text-blue-300">
              {t.nearby}
            </span>
            <button
              onClick={() => setNearbyMode(false)}
              className="font-semibold text-blue-700 dark:text-blue-300"
            >
              <HiX className="inline" /> {t.clear}
            </button>
          </div>
        )}

        <div className="relative">
          <HiSearch
            size={20}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t.search}
            className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 py-3 pl-10 pr-4 text-gray-900 dark:text-white outline-none"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-gray-500 font-semibold mb-2">
              {t.item}
            </label>
            <select
              value={selectedItem}
              onChange={(event) => setSelectedItem(event.target.value)}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 text-sm text-gray-900 dark:text-white"
            >
              <option value="">{t.item}</option>
              {items.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-500 font-semibold mb-2">
              {t.market}
            </label>
            <select
              value={selectedMarket}
              onChange={(event) => setSelectedMarket(event.target.value)}
              className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 text-sm text-gray-900 dark:text-white"
            >
              <option value="">{t.market}</option>
              {markets.map((market) => (
                <option key={market} value={market}>{market}</option>
              ))}
            </select>
          </div>
        </div>

        <select
          value={sort}
          onChange={(event) => {
            setSort(event.target.value);
            setNearbyMode(false);
          }}
          className="w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 text-sm text-gray-900 dark:text-white"
        >
          <option value="latest">{t.latest}</option>
          <option value="low">{t.low}</option>
          <option value="high">{t.high}</option>
        </select>

        {(search || selectedItem || selectedMarket) && (
          <button
            onClick={clearFilters}
            className="text-sm font-semibold text-red-600"
          >
            <HiX className="inline" /> {t.clear}
          </button>
        )}

        {loading && (
          <div className="rounded-2xl bg-white dark:bg-gray-900 p-7 text-center">
            <HiRefresh size={28} className="animate-spin mx-auto text-green-700" />
            <p className="text-sm text-gray-500 mt-3">{t.loading}</p>
          </div>
        )}

        {!loading && activeCategory !== "all" &&
          statuses[activeCategory] !== "success" && (
            <div className="rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 p-4">
              <p className="font-semibold text-sm text-orange-800 dark:text-orange-300">
                {statusText(activeCategory) || t.noData}
              </p>
            </div>
          )}

        {!loading && activeCategory === "all" &&
          records.length === 0 && (
            <div className="rounded-xl bg-orange-50 dark:bg-orange-950/30 border border-orange-200 dark:border-orange-900 p-4">
              <p className="font-semibold text-sm text-orange-800 dark:text-orange-300">
                {kn
                  ? "ಬೆಲೆಗಳ API ಸಂಪರ್ಕಗಳನ್ನು ಹೊಂದಿಸಿದ ನಂತರ ನೈಜ ಬೆಲೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ."
                  : "Real prices will appear here after the data API connections are configured."}
              </p>
            </div>
          )}

        {!loading && filteredRecords.length > 0 && (
          <section className="space-y-3">
            <h3 className="font-bold text-gray-900 dark:text-white">
              {kn ? "ಲಭ್ಯವಿರುವ ಬೆಲೆಗಳು" : "Available Prices"} ({filteredRecords.length})
            </h3>

            {filteredRecords.map((record, index) => {
              const group = GROUPS.find(
                (item) => item.id === record.category
              );

              const distance = distanceFor(record);

              return (
                <article
                  key={`${record.id}-${index}`}
                  className="rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 p-4 shadow-sm"
                >
                  <div className="flex justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-green-700 dark:text-green-400 font-semibold">
                        {group ? (kn ? group.kn : group.en) : record.category}
                      </p>
                      <h3 className="font-bold text-gray-900 dark:text-white mt-1">
                        {record.item}
                      </h3>
                      {record.variety && (
                        <p className="text-xs text-gray-500 mt-1">
                          {record.variety}
                        </p>
                      )}
                      {(record.market || record.district) && (
                        <p className="text-sm text-gray-500 mt-2">
                          <HiLocationMarker className="inline" />
                          {" "}{record.market}
                          {record.district ? `, ${record.district}` : ""}
                        </p>
                      )}
                    </div>

                    {distance && (
                      <span className="text-xs text-blue-700 dark:text-blue-300 shrink-0">
                        {distance}
                      </span>
                    )}
                  </div>

                  <div className="mt-4 rounded-xl bg-green-50 dark:bg-green-950/40 p-3">
                    <p className="text-xs text-green-700 dark:text-green-300">
                      {t.price}
                    </p>
                    <p className="text-2xl font-bold text-green-800 dark:text-green-300">
                      {money(record.price)}
                    </p>
                    {record.unit && (
                      <p className="text-xs text-gray-500 mt-1">
                        / {record.unit}
                      </p>
                    )}
                  </div>

                  {(record.minPrice !== null ||
                    record.maxPrice !== null ||
                    record.modalPrice !== null) && (
                    <div className="grid grid-cols-3 gap-2 mt-3">
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                        <p className="text-[11px] text-gray-500">{t.min}</p>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">
                          {money(record.minPrice)}
                        </p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                        <p className="text-[11px] text-gray-500">{t.max}</p>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">
                          {money(record.maxPrice)}
                        </p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2">
                        <p className="text-[11px] text-gray-500">{t.modal}</p>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">
                          {money(record.modalPrice)}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between gap-2 mt-3 text-xs text-gray-500">
                    <span>{t.date}: {formatDate(record.date)}</span>
                    {record.source && <span>{record.source}</span>}
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {!loading && activeRecords.length > 0 &&
          filteredRecords.length === 0 && (
            <div className="rounded-2xl bg-white dark:bg-gray-900 p-7 text-center text-gray-500">
              {t.noData}
            </div>
          )}

        <section className="rounded-2xl bg-gray-100 dark:bg-gray-900 p-4">
          <h3 className="font-bold text-sm text-gray-900 dark:text-white">
            {t.source}
          </h3>

          {(activeCategory === "all"
            ? GROUPS.flatMap((group) => CATEGORY_SOURCES[group.id] || [])
            : CATEGORY_SOURCES[activeCategory] || []
          )
            .filter((source, index, array) =>
              array.findIndex((item) => item.url === source.url) === index
            )
            .map((source) => (
              <a
                key={source.url}
                href={source.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2 py-3 text-sm text-green-700 dark:text-green-400"
              >
                {source.name}
                <HiExternalLink />
              </a>
            ))}

          <p className="text-xs text-gray-500 mt-2">
            {t.note}
          </p>
        </section>
      </main>
    </div>
  );
}
