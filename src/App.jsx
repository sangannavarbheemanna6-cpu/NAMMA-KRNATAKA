
import { useEffect, useState, lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import ErrorBoundary from "./components/ErrorBoundary";
import AppLayout from "./AppLayout";
import Auth from "./components/Auth";
import { initPushNotifications } from "./pushNotifications";
import { initWebPush } from "./webPush";

import Home from "./pages/Home";
import Portal from "./pages/Portal";
import Weather from "./pages/Weather";
import EmergencyServices from "./pages/EmergencyServices";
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

const News = lazy(() => import("./pages/News"));
const Health = lazy(() => import("./pages/Health"));
const Education = lazy(() => import("./pages/Education"));
const EducationFinder = lazy(() => import("./pages/EducationFinder"));
const Tourism = lazy(() => import("./pages/Tourism"));
// Lazy-loaded Market Prices
const MarketPrices = lazy(() => import("./pages/MarketPrices"));

function Loading() {
  return (
    <div style={{
      minHeight: "50vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      Loading NAMMA KARNATAKA...
    </div>
  );
}

export default function App() {
  const [nkSplash,setNkSplash]=useState(true); useEffect(()=>{const x=setTimeout(()=>setNkSplash(false),4000);return ()=>clearTimeout(x)},[]); const [authenticated, setAuthenticated] = useState(()=>localStorage.getItem("nk_logged_in")==="1");

  useEffect(() => {
    if(localStorage.getItem("nk_notif")!=="off"){initPushNotifications(); initWebPush();}
  }, []);

  if(nkSplash){return <div className="nk-splash"><img src="/namma-karnataka-splash.jpeg" alt="NAMMA KARNATAKA" className="nk-splash-img" /><h1 className="nk-splash-title">NAMMA KARNATAKA</h1><div className="nk-splash-bar"><span /></div></div>;} if (!authenticated) {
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
            <Route path="/education-finder" element={<EducationFinder />} />
            <Route path="/bus" element={<Bus />} />
            <Route path="/youth-hub" element={<YouthHub />} />
            <Route path="/govt-services" element={<GovtServices />} />
            <Route path="/traffic" element={<Traffic />} />
            <Route path="/tourism" element={<Tourism />} />
            <Route path="/market-prices" element={<MarketPrices />} />
            <Route path="/search" element={<Search />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/more" element={<More />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/portal" element={<Portal />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}
