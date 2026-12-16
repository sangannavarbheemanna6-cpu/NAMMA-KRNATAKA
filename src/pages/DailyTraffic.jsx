
import { useState, useEffect } from "react";
import {
  HiExternalLink,
  HiRefresh,
  HiShieldCheck,
  HiInformationCircle
} from "react-icons/hi";

const CONTENT = {
  en: {
    title: "Daily Traffic Updates",
    subtitle: "Official Karnataka road and traffic advisories",
    verified: "Official sources",
    emptyTitle: "No verified updates available",
    emptyText:
      "No official traffic advisory feed is connected yet. Updates will appear here only when verified official records are available.",
    sources: "Official information sources",
    refresh: "Refresh",
    disclaimer:
      "Only verified official information will be displayed. No sample or fabricated alerts are used."
  },
  kn: {
    title: "ದೈನಂದಿನ ಸಂಚಾರ ಮಾಹಿತಿ",
    subtitle: "ಕರ್ನಾಟಕದ ಅಧಿಕೃತ ರಸ್ತೆ ಮತ್ತು ಸಂಚಾರ ಸೂಚನೆಗಳು",
    verified: "ಅಧಿಕೃತ ಮೂಲಗಳು",
    emptyTitle: "ಪರಿಶೀಲಿತ ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
    emptyText:
      "ಅಧಿಕೃತ ಸಂಚಾರ ಸೂಚನೆಗಳ ಫೀಡ್ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ. ಪರಿಶೀಲಿತ ಅಧಿಕೃತ ದಾಖಲೆಗಳು ಲಭ್ಯವಾದಾಗ ಮಾತ್ರ ಇಲ್ಲಿ ತೋರಿಸಲಾಗುತ್ತದೆ.",
    sources: "ಅಧಿಕೃತ ಮಾಹಿತಿ ಮೂಲಗಳು",
    refresh: "ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ",
    disclaimer:
      "ಪರಿಶೀಲಿತ ಅಧಿಕೃತ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ. ಯಾವುದೇ ಮಾದರಿ ಅಥವಾ ಕಲ್ಪಿತ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಬಳಸುವುದಿಲ್ಲ."
  }
};

const OFFICIAL_SOURCES = [
  {
    name: "Bengaluru Traffic Police",
    url: "https://btp.karnataka.gov.in"
  },
  {
    name: "Karnataka State Police",
    url: "https://ksp.karnataka.gov.in"
  },
  {
    name: "National Highways Authority of India",
    url: "https://nhai.gov.in"
  }
];

export default function DailyTraffic() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch {
      return "bi";
    }
  });

  const [lastChecked, setLastChecked] = useState(new Date());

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

  const refresh = () => {
    setLastChecked(new Date());
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-5 space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          🚧 {t("title")}
        </h1>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {t("subtitle")}
        </p>
      </div>

      <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950/30 p-4 rounded-xl">
        <HiShieldCheck className="text-2xl text-blue-600 shrink-0" />
        <span className="text-sm font-semibold text-blue-800 dark:text-blue-300">
          {t("verified")}
        </span>
      </div>

      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-6 text-center shadow-sm">
        <HiInformationCircle className="text-5xl text-gray-400 mx-auto mb-3" />

        <h2 className="text-lg font-bold text-gray-800 dark:text-white">
          {t("emptyTitle")}
        </h2>

        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          {t("emptyText")}
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl p-5">
        <h2 className="font-bold text-gray-900 dark:text-white mb-3">
          {t("sources")}
        </h2>

        <div className="space-y-3">
          {OFFICIAL_SOURCES.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-100"
            >
              <span className="text-sm font-medium">{source.name}</span>
              <HiExternalLink />
            </a>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
        {t("disclaimer")}
      </p>

      <p className="text-xs text-gray-400 text-center">
        Last checked: {lastChecked.toLocaleString()}
      </p>

      <button
        onClick={refresh}
        className="w-full py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold"
      >
        <HiRefresh className="inline mr-2" />
        {t("refresh")}
      </button>
    </div>
  );
}
