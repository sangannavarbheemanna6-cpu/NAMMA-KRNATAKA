
import { useEffect, useState, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import ErrorBoundary from "./components/ErrorBoundary";
import AppLayout from "./layout/AppLayout";
import Auth from "./components/Auth";
import { initPushNotifications } from "./pushNotifications";

import Home from "./pages/Home";
import Weather from "./pages/Weather";
import News from "./pages/News";
import EmergencyServices from "./pages/EmergencyServices";
import Health from "./pages/Health";
import Education from "./pages/Education";
import Bus from "./pages/Bus";
import YouthHub from "./pages/YouthHub";
import Search from "./pages/Search";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import More from "./pages/More";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import NotFound from "./pages/NotFound";
import GovtServices from "./pages/GovtServices";
import Traffic from "./pages/Traffic";
import Tourism from "./pages/Tourism";

import LiveTraffic from "./pages/LiveTraffic";
import DailyTraffic from "./pages/DailyTraffic";

// Lazy-loaded Market Prices
const MarketPrices = lazy(() => import("./pages/MarketPrices"));

function Loading() {
  return (
    <div
      style={{
        minHeight: "50vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
    >
      Loading NAMMA KARNATAKA...
    </div>
  );
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    initPushNotifications();
  }, []);

  if (!authenticated) {
    return (
      <ErrorBoundary>
        <Auth onAuthenticated={() => setAuthenticated(true)} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/news" element={<News />} />

            <Route
              path="/emergency-services"
              element={<EmergencyServices />}
            />

            <Route path="/health" element={<Health />} />
            <Route path="/education" element={<Education />} />
            <Route path="/bus" element={<Bus />} />
            <Route path="/youth-hub" element={<YouthHub />} />
            <Route path="/govt-services" element={<GovtServices />} />

            {/* Existing Traffic Page */}
            <Route path="/traffic" element={<Traffic />} />

            {/* New Traffic Pages */}
            <Route path="/live-traffic" element={<LiveTraffic />} />
            <Route path="/daily-traffic" element={<DailyTraffic />} />

            <Route path="/tourism" element={<Tourism />} />
            <Route path="/market-prices" element={<MarketPrices />} />
            <Route path="/search" element={<Search />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/more" element={<More />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />

            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
