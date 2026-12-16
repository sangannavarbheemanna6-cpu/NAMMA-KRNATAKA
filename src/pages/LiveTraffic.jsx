
import { useState, useEffect } from "react";
import { HiLocationMarker, HiExternalLink, HiRefresh } from "react-icons/hi";

const CONTENT = {
  en: {
    title: "Live Traffic",
    subtitle: "Live traffic information from available external sources.",
    map: "Open Google Maps",
    police: "Bengaluru Traffic Police",
    astram: "BTP ASTraM Official App",
    noteTitle: "Important information",
    note: "Live traffic coverage depends on the external provider and available location data. This app does not generate or display unverified traffic conditions.",
    unavailable: "No independent live traffic feed is connected to this page yet.",
    refresh: "Refresh page",
    sources: "Traffic information sources"
  },
  kn: {
    title: "ನೇರ ಸಂಚಾರ ಮಾಹಿತಿ",
    subtitle: "ಲಭ್ಯವಿರುವ ಬಾಹ್ಯ ಮೂಲಗಳಿಂದ ಸಂಚಾರ ಮಾಹಿತಿ.",
    map: "Google Maps ತೆರೆಯಿರಿ",
    police: "ಬೆಂಗಳೂರು ಸಂಚಾರ ಪೊಲೀಸ್",
    astram: "BTP ASTraM ಅಧಿಕೃತ ಆ್ಯಪ್",
    noteTitle: "ಮುಖ್ಯ ಮಾಹಿತಿ",
    note: "ನೇರ ಸಂಚಾರದ ವ್ಯಾಪ್ತಿ ಬಾಹ್ಯ ಸೇವೆ ಮತ್ತು ಲಭ್ಯವಿರುವ ಸ್ಥಳದ ಮಾಹಿತಿಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ. ಪರಿಶೀಲಿಸದ ಸಂಚಾರ ಸ್ಥಿತಿಯನ್ನು ಈ ಆ್ಯಪ್ ಸೃಷ್ಟಿಸಿ ತೋರಿಸುವುದಿಲ್ಲ.",
    unavailable: "ಈ ಪುಟಕ್ಕೆ ಸ್ವತಂತ್ರ ನೇರ ಸಂಚಾರ ಫೀಡ್ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.",
    refresh: "ಮತ್ತೆ ಲೋಡ್ ಮಾಡಿ",
    sources: "ಸಂಚಾರ ಮಾಹಿತಿ ಮೂಲಗಳು"
  }
};

export default function LiveTraffic() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch {
      return "bi";
    }
  });

  useEffect(() => {
    const updateLanguage = (event) => {
      setLang(event.detail || localStorage.getItem("nk_lang") || "bi");
    };

    window.addEventListener("langchange", updateLanguage);
    return () => window.removeEventListener("langchange", updateLanguage);
  }, []);

  const t = (key) => {
    if (lang === "kn") return CONTENT.kn[key];
    if (lang === "en") return CONTENT.en[key];
    return `${CONTENT.en[key]} | ${CONTENT.kn[key]}`;
  };

  const openMaps = () => {
    window.open(
      "https://www.google.com/maps",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          🚦 {t("title")}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t("subtitle")}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-3 mb-4">
          <HiLocationMarker className="text-3xl text-blue-600" />
          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              {t("map")}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Google Maps external traffic service
            </p>
          </div>
        </div>

        <button
          onClick={openMaps}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl py-3"
        >
          {t("map")} <HiExternalLink className="inline ml-1" />
        </button>

        <p className="text-xs text-gray-500 dark:text-gray-400 mt-3">
          Open Google Maps and select Layers → Traffic to view available
          traffic conditions.
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="font-bold text-gray-900 dark:text-white mb-2">
          {t("noteTitle")}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {t("note")}
        </p>
        <p className="text-sm text-amber-700 dark:text-amber-300 mt-3">
          {t("unavailable")}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
        <h2 className="font-bold text-gray-900 dark:text-white mb-4">
          {t("sources")}
        </h2>

        <div className="space-y-3">
          <a
            href="https://btp.karnataka.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          >
            <span>{t("police")}</span>
            <HiExternalLink />
          </a>

          <a
            href="https://play.google.com/store/apps/details?id=com.BTPASTraM"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
          >
            <span>{t("astram")}</span>
            <HiExternalLink />
          </a>
        </div>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="w-full py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-medium"
      >
        <HiRefresh className="inline mr-2" />
        {t("refresh")}
      </button>
    </div>
  );
}
s
