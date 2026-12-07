
import React, { useState, useEffect, useCallback } from "react";

const SERVERS = [
  "https://ovp.dresel.systems/api-as/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://maps.vk.com/osm/tools/overpass/api/interpreter",
  "https://overpass-api.de/api/interpreter"
];

const DISTRICTS = [
  ["Bagalkot", "ಬಾಗಲಕೋಟೆ", 16.18, 75.69],
  ["Ballari", "ಬಳ್ಳಾರಿ", 15.14, 76.92],
  ["Belagavi", "ಬೆಳಗಾವಿ", 15.85, 74.50],
  ["Bengaluru Urban", "ಬೆಂಗಳೂರು ನಗರ", 12.97, 77.59],
  ["Bengaluru Rural", "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ", 13.28, 77.55],
  ["Bidar", "ಬೀದರ್", 17.91, 77.52],
  ["Chamarajanagar", "ಚಾಮರಾಜನಗರ", 11.92, 76.94],
  ["Chikkaballapur", "ಚಿಕ್ಕಬಳ್ಳಾಪುರ", 13.43, 77.72],
  ["Chikkamagaluru", "ಚಿಕ್ಕಮಗಳೂರು", 13.31, 75.77],
  ["Chitradurga", "ಚಿತ್ರದುರ್ಗ", 14.23, 76.40],
  ["Dakshina Kannada", "ದಕ್ಷಿಣ ಕನ್ನಡ", 12.87, 74.88],
  ["Davanagere", "ದಾವಣಗೆರೆ", 14.46, 75.92],
  ["Dharwad", "ಧಾರವಾಡ", 15.46, 75.01],
  ["Gadag", "ಗದಗ", 15.43, 75.63],
  ["Hassan", "ಹಾಸನ", 13.00, 76.10],
  ["Haveri", "ಹಾವೇರಿ", 14.79, 75.40],
  ["Kalaburagi", "ಕಲಬುರಗಿ", 17.33, 76.83],
  ["Kodagu", "ಕೊಡಗು", 12.42, 75.74],
  ["Kolar", "ಕೋಲಾರ", 13.13, 78.13],
  ["Koppal", "ಕೊಪ್ಪಳ", 15.35, 76.15],
  ["Mandya", "ಮಂಡ್ಯ", 12.52, 76.89],
  ["Mysuru", "ಮೈಸೂರು", 12.30, 76.65],
  ["Raichur", "ರಾಯಚೂರು", 16.20, 77.36],
  ["Ramanagara", "ರಾಮನಗರ", 12.72, 77.28],
  ["Shivamogga", "ಶಿವಮೊಗ್ಗ", 13.93, 75.57],
  ["Tumakuru", "ತುಮಕೂರು", 13.34, 77.10],
  ["Udupi", "ಉಡುಪಿ", 13.34, 74.74],
  ["Uttara Kannada", "ಉತ್ತರ ಕನ್ನಡ", 14.80, 74.13],
  ["Vijayapura", "ವಿಜಯಪುರ", 16.83, 75.71],
  ["Yadgir", "ಯಾದಗಿರಿ", 16.77, 77.13],
  ["Vijayanagara", "ವಿಜಯನಗರ", 15.27, 76.39]
];

const CATEGORIES = [
  { id: "all", en: "All", kn: "ಎಲ್ಲವೂ", tags: null },
  { id: "hospital", en: "Hospitals", kn: "ಆಸ್ಪತ್ರೆಗಳು", tags: '["amenity"="hospital"]' },
  { id: "clinic", en: "Clinics", kn: "ಕ್ಲಿನಿಕ್", tags: '["amenity"="clinic"]' },
  { id: "pharmacy", en: "Pharmacies", kn: "ಔಷಧಿ ಅಂಗಡಿ", tags: '["amenity"="pharmacy"]' },
  { id: "doctors", en: "Doctors", kn: "ವೈದ್ಯರು", tags: '["amenity"="doctors"]' },
  { id: "dentist", en: "Dental", kn: "ದಂತ ಚಿಕಿತ್ಸಾಲಯ", tags: '["amenity"="dentist"]' },
  { id: "lab", en: "Diagnostic Labs", kn: "ಲ್ಯಾಬ್", tags: '["healthcare"="laboratory"]' }
];

const txt = (tags, key) => tags?.[key] || "";

function makeQuery(area, category) {
  const filters = category === "all"
    ? `
      nwr["amenity"~"^(hospital|clinic|doctors|pharmacy|dentist)$"]${area};
      nwr["healthcare"~"^(hospital|clinic|doctor|pharmacy|laboratory)$"]${area};
    `
    : category === "lab"
      ? `nwr["healthcare"="laboratory"]${area};`
      : `nwr["amenity"="${category}"]${area};`;

  return `
    [out:json][timeout:45];
    (
      ${filters}
    );
    out center tags;
  `;
}

async function fetchOSM(query) {
  let lastError;

  for (const server of SERVERS) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 55000);

    try {
      const response = await fetch(server, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
        },
        body: "data=" + encodeURIComponent(query),
        signal: controller.signal
      });

      if (!response.ok) {
        throw new Error("Server HTTP " + response.status);
      }

      const data = await response.json();

      if (data.remark) {
        throw new Error(data.remark);
      }

      if (!Array.isArray(data.elements)) {
        throw new Error("Invalid OpenStreetMap response");
      }

      return data.elements;
    } catch (error) {
      lastError = error;
      console.warn("OSM server failed:", server, error);
    } finally {
      clearTimeout(timer);
    }
  }

  throw lastError || new Error("All OpenStreetMap servers unavailable");
}

function convertResults(elements) {
  return elements.map(item => {
    const tags = item.tags || {};
    const lat = item.lat ?? item.center?.lat;
    const lon = item.lon ?? item.center?.lon;

    if (!lat || !lon) return null;

    return {
      id: `${item.type}-${item.id}`,
      name: txt(tags, "name") || txt(tags, "name:en") || "Unnamed healthcare facility",
      address: [
        tags["addr:street"],
        tags["addr:suburb"],
        tags["addr:city"] || tags["addr:district"]
      ].filter(Boolean).join(", "),
      phone: txt(tags, "phone") || txt(tags, "contact:phone"),
      website: txt(tags, "website") || txt(tags, "contact:website"),
      hours: txt(tags, "opening_hours"),
      type: txt(tags, "amenity") || txt(tags, "healthcare") || "Healthcare",
      lat,
      lon
    };
  }).filter(Boolean);
}

export default function Health() {
  const [language, setLanguage] = useState("kn");
  const [district, setDistrict] = useState("Koppal");
  const [category, setCategory] = useState("all");
  const [facilities, setFacilities] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [location, setLocation] = useState(null);
  const [nearbyMode, setNearbyMode] = useState(false);
  const [lastSearch, setLastSearch] = useState("");
  const [favorites, setFavorites] = useState([]);

  const kn = language === "kn";

  const searchArea = useCallback(async (lat, lon, radius, selectedCategory, label) => {
    setLoading(true);
    setError("");
    setFacilities([]);
    setLastSearch(label);

    const area = `(around:${radius},${lat},${lon})`;
    const query = makeQuery(area, selectedCategory);

    try {
      const elements = await fetchOSM(query);
      const results = convertResults(elements);
      setFacilities(results);

      if (results.length === 0) {
        setError(kn ? "ಈ ಪ್ರದೇಶದಲ್ಲಿ ಫಲಿತಾಂಶಗಳು ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ವಿಭಾಗ ಆಯ್ಕೆಮಾಡಿ." : "No results found. Try another category or area.");
      }
    } catch (e) {
      console.error(e);
      setError(kn
        ? "OpenStreetMap ಸರ್ವರ್‌ಗಳು ಈಗ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
        : "OpenStreetMap servers are currently unavailable. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [kn]);

  const searchDistrict = useCallback(async () => {
    const selected = DISTRICTS.find(d => d[0] === district);
    if (!selected) return;

    setNearbyMode(false);
    setLocation(null);
    await searchArea(selected[2], selected[3], 25000, category, selected[1] + " / " + selected[0]);
  }, [district, category, searchArea]);

  const useMyLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError(kn ? "ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ Location ಸೌಲಭ್ಯ ಇಲ್ಲ." : "Location is not supported on this device.");
      return;
    }

    setLoading(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      async position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        setLocation({ lat, lon });
        setNearbyMode(true);
        await searchArea(lat, lon, 10000, category, kn ? "ನನ್ನ ಸ್ಥಳದ ಸುತ್ತಮುತ್ತ" : "Near my location");
      },
      () => {
        setLoading(false);
        setError(kn
          ? "Location permission ನೀಡಿ ಅಥವಾ GPS ಆನ್ ಮಾಡಿ."
          : "Please allow location permission and enable GPS.");
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 }
    );
  }, [category, kn, searchArea]);

  useEffect(() => {
    searchDistrict();
  }, []);

  const filtered = facilities.filter(item => {
    const q = search.toLowerCase();
    return item.name.toLowerCase().includes(q) ||
      item.address.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q);
  });

  const toggleFavorite = id => {
    setFavorites(old => old.includes(id)
      ? old.filter(x => x !== id)
      : [...old, id]);
  };

  const title = (en, kannada) => kn ? kannada : en;

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <button style={styles.back} onClick={() => window.history.back()}>←</button>
        <div style={{ flex: 1 }}>
          <div style={styles.headerTitle}>{title("Health Finder", "ಆರೋಗ್ಯ ಸೇವೆಗಳು")}</div>
          <div style={styles.headerSub}>{title("Find healthcare near you", "ನಿಮ್ಮ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಸೇವೆಗಳನ್ನು ಹುಡುಕಿ")}</div>
        </div>
        <button style={styles.lang} onClick={() => setLanguage(kn ? "en" : "kn")}>
          {kn ? "EN" : "ಕನ್ನಡ"}
        </button>
      </header>

      <main style={styles.main}>
        <section style={styles.locationCard}>
          <div style={styles.locationIcon}>📍</div>
          <div style={{ flex: 1 }}>
            <b>{title("Find near me", "ನನ್ನ ಹತ್ತಿರ ಹುಡುಕಿ")}</b>
            <p>{title("Use your GPS location to find nearby facilities", "GPS ಬಳಸಿ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ")}</p>
          </div>
          <button style={styles.gpsButton} onClick={useMyLocation} disabled={loading}>
            {title("Use GPS", "GPS ಬಳಸಿ")}
          </button>
        </section>

        <h3 style={styles.sectionTitle}>{title("Select district", "ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ")}</h3>
        <select
          value={district}
          onChange={e => setDistrict(e.target.value)}
          style={styles.select}
        >
          {DISTRICTS.map(d => (
            <option key={d[0]} value={d[0]}>{kn ? d[1] : d[0]}</option>
          ))}
        </select>

        <button style={styles.searchButton} onClick={searchDistrict} disabled={loading}>
          🔍 {title("Search district", "ಜಿಲ್ಲೆಯಲ್ಲಿ ಹುಡುಕಿ")}
        </button>

        <h3 style={styles.sectionTitle}>{title("Healthcare category", "ಆರೋಗ್ಯ ಸೇವೆಯ ವಿಧ")}</h3>
        <div style={styles.categories}>
          {CATEGORIES.map(c => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              style={{
                ...styles.category,
                ...(category === c.id ? styles.categoryActive : {})
              }}
            >
              {kn ? c.kn : c.en}
            </button>
          ))}
        </div>

        <div style={styles.resultHeader}>
          <div>
            <h3 style={{ margin: 0 }}>{title("Search results", "ಹುಡುಕಾಟದ ಫಲಿತಾಂಶಗಳು")}</h3>
            <small style={{ color: "#64748b" }}>{lastSearch}</small>
          </div>
          <span style={styles.count}>{facilities.length}</span>
        </div>

        <input
          style={styles.input}
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={title("Search hospital or area...", "ಆಸ್ಪತ್ರೆ ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ...")}
        />

        {loading && (
          <div style={styles.message}>
            <div style={styles.spinner}>⏳</div>
            <b>{title("Searching OpenStreetMap...", "OpenStreetMap ನಲ್ಲಿ ಹುಡುಕಲಾಗುತ್ತಿದೆ...")}</b>
            <p>{title("Please wait. This may take some time.", "ದಯವಿಟ್ಟು ಕಾಯಿರಿ.")}</p>
          </div>
        )}

        {!loading && error && (
          <div style={styles.error}>
            <div style={{ fontSize: 28 }}>⚠️</div>
            <b>{error}</b>
            <button style={styles.retry} onClick={nearbyMode ? useMyLocation : searchDistrict}>
              ↻ {title("Try again", "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ")}
            </button>
          </div>
        )}

        {!loading && !error && filtered.map(item => (
          <article key={item.id} style={styles.facility}>
            <div style={styles.facilityTop}>
              <div style={styles.hospitalIcon}>🏥</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <b style={styles.facilityName}>{item.name}</b>
                <div style={styles.type}>{item.type}</div>
              </div>
              <button style={styles.favorite} onClick={() => toggleFavorite(item.id)}>
                {favorites.includes(item.id) ? "❤️" : "♡"}
              </button>
            </div>

            {item.address && <p style={styles.detail}>📍 {item.address}</p>}
            {item.phone && <p style={styles.detail}>📞 {item.phone}</p>}
            {item.hours && <p style={styles.detail}>🕒 {item.hours}</p>}

            <div style={styles.actions}>
              {item.phone && (
                <a style={styles.call} href={`tel:${item.phone}`}>📞 {title("Call", "ಕರೆ ಮಾಡಿ")}</a>
              )}
              <a
                style={styles.direction}
                href={`https://www.openstreetmap.org/directions?from=&to=${item.lat}%2C${item.lon}`}
                target="_blank"
                rel="noreferrer"
              >
                🧭 {title("Directions", "ದಾರಿ")}
              </a>
              {item.website && (
                <a style={styles.website} href={item.website} target="_blank" rel="noreferrer">
                  🌐 {title("Website", "ವೆಬ್‌ಸೈಟ್")}
                </a>
              )}
            </div>
          </article>
        ))}

        {!loading && !error && filtered.length === 0 && facilities.length > 0 && (
          <div style={styles.message}>{title("No matching facilities.", "ಹೊಂದಾಣಿಕೆಯ ಫಲಿತಾಂಶಗಳಿಲ್ಲ.")}</div>
        )}

        <div style={styles.footer}>
          <b>OpenStreetMap</b>
          <p>{title("Healthcare data is provided by OpenStreetMap contributors. Information may be incomplete or outdated. Please verify before visiting.", "ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು OpenStreetMap ಒದಗಿಸುತ್ತದೆ. ಮಾಹಿತಿ ಅಪೂರ್ಣವಾಗಿರಬಹುದು. ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.")}</p>
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">© OpenStreetMap contributors</a>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: "100vh", background: "#f5f7fb", color: "#172033", fontFamily: "Arial, sans-serif", paddingBottom: 30 },
  header: { background: "#087f5b", color: "white", padding: "18px 16px", display: "flex", alignItems: "center", gap: 12 },
  back: { background: "transparent", color: "white", border: 0, fontSize: 27, cursor: "pointer" },
  headerTitle: { fontSize: 21, fontWeight: 800 },
  headerSub: { fontSize: 12, opacity: .9, marginTop: 4 },
  lang: { background: "white", color: "#087f5b", border: 0, borderRadius: 9, padding: "9px 12px", fontWeight: 800 },
  main: { maxWidth: 700, margin: "auto", padding: 15 },
  locationCard: { display: "flex", alignItems: "center", gap: 10, background: "white", padding: 14, borderRadius: 15, boxShadow: "0 2px 10px #00000008", marginBottom: 20 },
  locationIcon: { fontSize: 28 },
  gpsButton: { background: "#087f5b", color: "white", border: 0, borderRadius: 9, padding: "11px 12px", fontWeight: 700 },
  sectionTitle: { fontSize: 16, margin: "18px 0 10px" },
  select: { width: "100%", padding: 13, border: "1px solid #dce3ea", borderRadius: 10, background: "white", fontSize: 15 },
  searchButton: { width: "100%", marginTop: 10, padding: 13, border: 0, borderRadius: 10, background: "#087f5b", color: "white", fontWeight: 800, fontSize: 15 },
  categories: { display: "flex", gap: 8, overflowX: "auto", paddingBottom: 8 },
  category: { flexShrink: 0, border: "1px solid #dce3ea", background: "white", borderRadius: 20, padding: "9px 13px", color: "#334155" },
  categoryActive: { background: "#087f5b", borderColor: "#087f5b", color: "white", fontWeight: 700 },
  resultHeader: { display: "flex", alignItems: "center", justifyContent: "space-between", margin: "22px 0 12px" },
  count: { background: "#d9f5e9", color: "#087f5b", padding: "7px 12px", borderRadius: 20, fontWeight: 800 },
  input: { width: "100%", boxSizing: "border-box", padding: 13, border: "1px solid #dce3ea", borderRadius: 10, fontSize: 15, marginBottom: 14, background: "white" },
  message: { textAlign: "center", padding: 30, background: "white", borderRadius: 13, marginTop: 12 },
  spinner: { fontSize: 28, marginBottom: 10 },
  error: { background: "#fff1f0", color: "#a83232", borderRadius: 13, padding: 20, textAlign: "center", marginTop: 12 },
  retry: { display: "block", margin: "15px auto 0", background: "#087f5b", color: "white", border: 0, padding: "11px 22px", borderRadius: 9, fontWeight: 700 },
  facility: { background: "white", borderRadius: 14, padding: 15, marginBottom: 12, boxShadow: "0 2px 10px #00000008" },
  facilityTop: { display: "flex", alignItems: "center", gap: 10 },
  hospitalIcon: { width: 43, height: 43, borderRadius: 12, background: "#e5f6ee", display: "grid", placeItems: "center", fontSize: 22 },
  facilityName: { fontSize: 16, overflowWrap: "anywhere" },
  type: { color: "#087f5b", fontSize: 12, marginTop: 4, textTransform: "capitalize" },
  favorite: { border: 0, background: "transparent", fontSize: 23 },
  detail: { fontSize: 13, color: "#526174", margin: "10px 0 0", overflowWrap: "anywhere" },
  actions: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 14 },
  call: { background: "#e5f6ee", color: "#087f5b", padding: "9px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 700 },
  direction: { background: "#eaf1ff", color: "#2457a7", padding: "9px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 700 },
  website: { background: "#f1f5f9", color: "#334155", padding: "9px 12px", borderRadius: 8, textDecoration: "none", fontSize: 13, fontWeight: 700 },
  footer: { textAlign: "center", color: "#64748b", fontSize: 12, padding: 20, marginTop: 20 },
};
