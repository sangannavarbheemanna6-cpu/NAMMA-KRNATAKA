import { useState, useEffect } from "react";
import { initWebPush, disableWebPush } from "../webPush";
import { initPushNotifications, disablePushNotifications } from "../pushNotifications";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft,
  HiSun,
  HiMoon,
  HiDesktopComputer,
  HiTrash,
  HiShieldCheck,
  HiInformationCircle,
} from "react-icons/hi";

const T = {
  en: {
    t: "Settings",
    theme: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Language",
    en: "English",
    kn: "ಕನ್ನಡ",
    bi: "Bilingual",
    notifications: "Notifications",
    notificationsDesc:
      "Enable notifications to receive important updates from NAMMA KARNATAKA.",
    enableNotifications: "Enable Notifications",
    notificationsEnabled: "Notifications Enabled",
    cache: "Storage",
    clearCache: "Clear Cache",
    cacheDesc: "Remove cached data and reload",
    about: "About",
    appName: "NAMMA KARNATAKA",
    version: "1.0.0",
    desc:
      "Public Services Platform for Karnataka. Real-time weather, news, emergency services, health, education, and more.",
    dataSources: "Data Sources",
    dataList:
      "Open-Meteo (Weather), News RSS feeds, data.gov.in, OpenStreetMap (Hospitals), ICAR/KVK",
    privacy: "Privacy Policy",
    terms: "Terms",
  },

  kn: {
    t: "ಸೆಟ್ಟಿಂಗ್‌ಗಳು",
    theme: "ಥೀಮ್",
    light: "ಬೆಳಕು",
    dark: "ಡಾರ್ಕ್",
    system: "ಸಿಸ್ಟಮ್",
    language: "ಭಾಷೆ",
    en: "ಇಂಗ್ಲಿಷ್",
    kn: "ಕನ್ನಡ",
    bi: "ದ್ವಿಭಾಷಾ",
    notifications: "ಅಧಿಸೂಚನೆಗಳು",
    notificationsDesc:
      "NAMMA KARNATAKA ಯ ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
    enableNotifications: "ಅಧಿಸೂಚನೆಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ",
    notificationsEnabled: "ಅಧಿಸೂಚನೆಗಳು ಸಕ್ರಿಯವಾಗಿವೆ",
    cache: "ಶೇಖರಣೆ",
    clearCache: "ಶೇಖರಣೆ ಅಳಿಸಿ",
    cacheDesc: "ಶೇಖರಿಸಿದ ಡೇಟಾ ತೆಗೆದು ಮರುಲೋಡ್",
    about: "ಬಗ್ಗೆ",
    appName: "ನಮ್ಮ ಕರ್ನಾಟಕ",
    version: "೧.೦.೦",
    desc:
      "ಕರ್ನಾಟಕ ಸಾರ್ವಜನಿಕ ಸೇವಾ ವೇದಿಕೆ. ನೈಜ-ಸಮಯದ ಹವಾಮಾನ, ಸುದ್ದಿ, ತುರ್ತು ಸೇವೆಗಳು, ಆರೋಗ್ಯ, ಶಿಕ್ಷಣ ಮತ್ತು ಇನ್ನಷ್ಟು.",
    dataSources: "ಡೇಟಾ ಮೂಲಗಳು",
    dataList:
      "Open-Meteo (ಹವಾಮಾನ), News RSS (ಸುದ್ದಿ), data.gov.in, OpenStreetMap (ಆಸ್ಪತ್ರೆ), ICAR/KVK",
    privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
    terms: "ನಿಯಮಗಳು",
  },
};

export default function Settings() {
  const n = useNavigate();

  const s = useState(function () {
    try {
      return localStorage.getItem("nk_lang") || "bi";
    } catch (e) {
      return "bi";
    }
  });

  const l = s[0];
  const sl = s[1];

  const R = function (en, kn) {
    if (l === "en") return en;
    if (l === "kn") return kn;
    return en + " | " + kn;
  };

  const _th = useState(function () {
    return localStorage.getItem("nk_theme") || "system";
  });

  const theme = _th[0];
  const sth = _th[1];

  const _cl = useState(false);
  const cleared = _cl[0];
  const scleared = _cl[1];

  const _np = useState(function () {
    try {
      return localStorage.getItem("nk_notif")!=="off" && Notification.permission === "granted";
    } catch (e) {
      return false;
    }
  });

  const notificationsEnabled = _np[0];
  const setNotificationsEnabled = _np[1];

  useEffect(function () {
    const h = function (e) {
      sl(e.detail);
    };

    window.addEventListener("langchange", h);

    return function () {
      window.removeEventListener("langchange", h);
    };
  }, []);

  const setTheme = function (t) {
    sth(t);
    localStorage.setItem("nk_theme", t);

    if (t === "dark") {
      document.documentElement.classList.add("dark");
    } else if (t === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      if (
        window.matchMedia("(prefers-color-scheme:dark)").matches
      ) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  const enableNotifications = async function () {
    if (notificationsEnabled) { localStorage.setItem("nk_notif","off"); setNotificationsEnabled(false); disableWebPush(); disablePushNotifications(); return; }
    localStorage.setItem("nk_notif","on");
    try {
      initPushNotifications(); const token = await initWebPush(true);

      if (token) { alert("Notification ON success 💛"); setNotificationsEnabled(true);
        return;
      }

      try {
        alert("Notification ON aglilla: "+(window.__nkPushError||Notification.permission)); setNotificationsEnabled(false);
      } catch (e) {
        setNotificationsEnabled(false);
      }
    } catch (error) {
      console.error("Notification button error:", error);
      setNotificationsEnabled(false);
    }
  };

  const clearCache = function () {
    try {
      scleared(true);

      setTimeout(function () {
        window.location.reload();
      }, 800);
    } catch (e) {
      scleared(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-4">

      {/* HEADER */}

      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={function () {
            n("/");
          }}
          className="w-9 h-9 rounded-lg bg-white dark:bg-gray-800 shadow-sm border dark:border-gray-700 flex items-center justify-center text-gray-500"
        >
          <HiArrowLeft size={18} />
        </button>

        <h1 className="text-lg font-bold text-gray-800 dark:text-gray-100">
          {R(T.en.t, T.kn.t)}
        </h1>
      </div>

      <div className="space-y-4">

        {/* NOTIFICATIONS */}

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
            {R(T.en.notifications, T.kn.notifications)}
          </h3>

          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">
            {R(T.en.notificationsDesc, T.kn.notificationsDesc)}
          </p>

          <button
            onClick={enableNotifications}
            type="button"
            className={
              "w-full py-3 rounded-xl text-sm font-bold shadow transition-all " +
              (notificationsEnabled
                ? "bg-green-600 text-white"
                : "bg-primary-600 text-white")
            }
          >
            {notificationsEnabled
              ? R("Notifications ON - Tap to OFF","ಅಧಿಸೂಚನೆ ON - OFF ಮಾಡಲು ಒತ್ತಿ")
              : R(T.en.enableNotifications, T.kn.enableNotifications)}
          </button>
        </div>

        {/* THEME */}

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-3">
            {R(T.en.theme, T.kn.theme)}
          </h3>

          <div className="flex gap-2">
            {[
              {
                v: "light",
                icon: HiSun,
                l: "light",
              },
              {
                v: "dark",
                icon: HiMoon,
                l: "dark",
              },
              {
                v: "system",
                icon: HiDesktopComputer,
                l: "system",
              },
            ].map(function (o) {
              return (
                <button
                  key={o.v}
                  onClick={function () {
                    setTheme(o.v);
                  }}
                  className={
                    "flex-1 py-3 rounded-xl flex flex-col items-center gap-1 transition-all " +
                    (theme === o.v
                      ? "bg-primary-600 text-white shadow"
                      : "bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400")
                  }
                >
                  <o.icon size={20} />

                  <span className="text-xs font-medium">
                    {R(
                      o.l === "light"
                        ? T.en.light
                        : o.l === "dark"
                        ? T.en.dark
                        : T.en.system,
                      o.l === "light"
                        ? T.kn.light
                        : o.l === "dark"
                        ? T.kn.dark
                        : T.kn.system
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* LANGUAGE */}

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-3">
            {R(T.en.language, T.kn.language)}
          </h3>

          <div className="flex gap-2">
            {[
              {
                v: "en",
                l: R(T.en.en, T.kn.en),
              },
              {
                v: "kn",
                l: R(T.en.kn, T.kn.kn),
              },
              {
                v: "bi",
                l: R(T.en.bi, T.kn.bi),
              },
            ].map(function (o) {
              return (
                <button
                  key={o.v}
                  onClick={function () {
                    sl(o.v);
                    localStorage.setItem("nk_lang", o.v);

                    window.dispatchEvent(
                      new CustomEvent("langchange", {
                        detail: o.v,
                      })
                    );
                  }}
                  className={
                    "flex-1 py-3 rounded-xl text-sm font-medium transition-all " +
                    (l === o.v
                      ? "bg-primary-600 text-white shadow"
                      : "bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-400")
                  }
                >
                  {o.l}
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border dark:border-gray-700"><h3 className="text-sm font-bold mb-3">🌐 Select Language | ಭಾಷೆ ಆಯ್ಕೆ</h3><div className="grid grid-cols-2 gap-2">{[["kn","ಕನ್ನಡ Kannada"],["en","English"],["tcy","ತುಳು Tulu"],["kfa","ಕೊಡವ Kodava"],["kok","कोंकणी Konkani"],["hi","हिन्दी Hindi"],["ur","اردو Urdu"],["ta","தமிழ் Tamil"],["te","తెలుగు Telugu"],["mr","मराठी Marathi"]].map(function(o){return <button key={o[0]} onClick={function(){localStorage.setItem("nk_translate",o[0]);document.cookie="googtrans=/en/"+(o[0]==="tcy"||o[0]==="kfa"?"kn":o[0])+";path=/";window.location.reload();}} className="py-3 rounded-xl bg-gray-50 dark:bg-gray-700 font-bold">{o[1]}</button>})}</div></div>
        {/* STORAGE */}

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
            {R(T.en.cache, T.kn.cache)}
          </h3>

          <p className="text-xs text-gray-500 mb-3">
            {R(T.en.cacheDesc, T.kn.cacheDesc)}
          </p>

          <button
            onClick={clearCache}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors"
          >
            <HiTrash size={16} />

            {cleared
              ? R("Cleared!", "ಅಳಿಸಲಾಗಿದೆ!")
              : R(T.en.clearCache, T.kn.clearCache)}
          </button>
        </div>

        {/* ABOUT */}

        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border dark:border-gray-700">
          <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100 mb-2">
            {R(T.en.about, T.kn.about)}
          </h3>

          <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100">
            {R(T.en.appName, T.kn.appName)}
          </h2>

          <p className="text-xs text-gray-400">
            v{R(T.en.version, T.kn.version)}
          </p>

          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 leading-relaxed">
            {R(T.en.desc, T.kn.desc)}
          </p>

          <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
              {R(T.en.dataSources, T.kn.dataSources)}
            </p>

            <p className="text-xs text-gray-400 mt-1">
              {R(T.en.dataList, T.kn.dataList)}
            </p>
          </div>

          <div className="flex gap-3 mt-3">
            <button
              onClick={function () {
                n("/privacy");
              }}
              className="text-xs text-primary-600 dark:text-primary-400 flex items-center gap-1"
            >
              <HiShieldCheck size={14} />
              {R(T.en.privacy, T.kn.privacy)}
            </button>

            <button
              onClick={function () {
                n("/terms");
              }}
              className="text-xs text-primary-600 dark:text-primary-400 flex items-center gap-1"
            >
              <HiInformationCircle size={14} />
              {R(T.en.terms, T.kn.terms)}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
