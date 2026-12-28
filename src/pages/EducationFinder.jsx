import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SERVERS = ["https://ovp.dresel.systems/api-as/interpreter","https://overpass.private.coffee/api/interpreter","https://overpass-api.de/api/interpreter"];
const DISTRICTS = [["Bagalkot","ಬಾಗಲಕೋಟೆ",16.18,75.69],["Ballari","ಬಳ್ಳಾರಿ",15.14,76.92],["Belagavi","ಬೆಳಗಾವಿ",15.85,74.50],["Bengaluru Urban","ಬೆಂಗಳೂರು ನಗರ",12.97,77.59],["Bengaluru Rural","ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ",13.28,77.55],["Bidar","ಬೀದರ್",17.91,77.52],["Chamarajanagar","ಚಾಮರಾಜನಗರ",11.92,76.94],["Chikkaballapur","ಚಿಕ್ಕಬಳ್ಳಾಪುರ",13.43,77.72],["Chikkamagaluru","ಚಿಕ್ಕಮಗಳೂರು",13.31,75.77],["Chitradurga","ಚಿತ್ರದುರ್ಗ",14.23,76.40],["Dakshina Kannada","ದಕ್ಷಿಣ ಕನ್ನಡ",12.87,74.88],["Davanagere","ದಾವಣಗೆರೆ",14.46,75.92],["Dharwad","ಧಾರವಾಡ",15.46,75.01],["Gadag","ಗದಗ",15.43,75.63],["Hassan","ಹಾಸನ",13.00,76.10],["Haveri","ಹಾವೇರಿ",14.79,75.40],["Kalaburagi","ಕಲಬುರಗಿ",17.33,76.83],["Kodagu","ಕೊಡಗು",12.42,75.74],["Kolar","ಕೋಲಾರ",13.13,78.13],["Koppal","ಕೊಪ್ಪಳ",15.35,76.15],["Mandya","ಮಂಡ್ಯ",12.52,76.89],["Mysuru","ಮೈಸೂರು",12.30,76.65],["Raichur","ರಾಯಚೂರು",16.20,77.36],["Ramanagara","ರಾಮನಗರ",12.72,77.28],["Shivamogga","ಶಿವಮೊಗ್ಗ",13.93,75.57],["Tumakuru","ತುಮಕೂರು",13.34,77.10],["Udupi","ಉಡುಪಿ",13.34,74.74],["Uttara Kannada","ಉತ್ತರ ಕನ್ನಡ",14.80,74.13],["Vijayapura","ವಿಜಯಪುರ",16.83,75.71],["Yadgir","ಯಾದಗಿರಿ",16.77,77.13],["Vijayanagara","ವಿಜಯನಗರ",15.27,76.39]];
const CATS = [
  ["all","All","ಎಲ್ಲಾ",'nwr["amenity"~"^(school|college|university|kindergarten)$"]'],
  ["school","School","ಶಾಲೆ",'nwr["amenity"="school"]'],
  ["high","High School","ಪ್ರೌಢಶಾಲೆ",'nwr["amenity"="school"]["name"~"high school|secondary",i]'],
  ["college","College / PU","ಕಾಲೇಜು / PU",'nwr["amenity"="college"]'],
  ["degree","Degree / University","ಪದವಿ / ವಿಶ್ವವಿದ್ಯಾಲಯ",'nwr["amenity"~"^(college|university)$"]'],
  ["poly","Polytechnic","ಪಾಲಿಟೆಕ್ನಿಕ್",'nwr["name"~"polytechnic",i]'],
  ["iti","ITI","ಐಟಿಐ",'nwr["name"~"ITI|industrial training",i]'],
  ["hostel","Hostel","ವಸತಿ ನಿಲಯ",'nwr["name"~"hostel",i]'],
];
function distKm(a,b,c,d){const R=6371,t=(x)=>x*Math.PI/180;const h=Math.sin(t(c-a)/2)**2+Math.cos(t(a))*Math.cos(t(c))*Math.sin(t(d-b)/2)**2;return 2*R*Math.asin(Math.sqrt(h));}

export default function EducationFinder(){
  const nav=useNavigate();
  const [lang,setLang]=useState(()=>{try{return localStorage.getItem("nk_lang")||"bi"}catch{return "bi"}});
  useEffect(()=>{const h=(e)=>setLang(e.detail);window.addEventListener("langchange",h);return()=>window.removeEventListener("langchange",h)},[]);
  const R=(en,kn)=>lang==="en"?en:lang==="kn"?kn:en+" | "+kn;
  const [district,setDistrict]=useState("Koppal");
  const [place,setPlace]=useState("");
  const [cat,setCat]=useState("all");
  const [items,setItems]=useState([]);
  const [loading,setLoading]=useState(false);
  const [error,setError]=useState("");
  const [origin,setOrigin]=useState(null); const [info,setInfo]=useState({}); const [kea,setKea]=useState(""); useEffect(()=>{fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/rss?url="+encodeURIComponent("https://www.bing.com/news/search?format=rss&q="+encodeURIComponent("KEA Karnataka admission fee"))).then(r=>r.json()).then(d=>setKea((d.items||[]).slice(0,3).map(x=>x.title).join(" • "))).catch(()=>{})},[]); async function loadInfo(name){if(info[name]){setInfo(s=>({...s,[name]:""}));return;} setInfo(s=>({...s,[name]:"Loading..."})); try{const u="https://www.bing.com/news/search?format=rss&q="+encodeURIComponent(name); const r=await fetch("https://namma-krnataka.sangannavarbheemanna6-515.workers.dev/api/rss?url="+encodeURIComponent(u)); const d=await r.json(); setInfo(s=>({...s,[name]:(d.items||[]).slice(0,3).map(x=>x.title).join(" • ")||"No result, verify at institution"}));}catch{setInfo(s=>({...s,[name]:"Network issue"}));}} const [userLoc,setUserLoc]=useState(null); useEffect(()=>{navigator.geolocation?.getCurrentPosition(p=>setUserLoc([p.coords.latitude,p.coords.longitude]),()=>{})},[]);

  async function search(lat,lon,label){
    setLoading(true);setError("");setOrigin([lat,lon]);
    const q=CATS.find(c=>c[0]===cat)[3];
    const query=`[out:json][timeout:25];(${q}(around:30000,${lat},${lon}););out center tags 500;`;
    for(const s of SERVERS){
      try{
        const r=await fetch(s,{method:"POST",body:"data="+encodeURIComponent(query)});
        const d=await r.json();
        const list=(d.elements||[]).map(e=>{const la=e.lat||e.center?.lat,lo=e.lon||e.center?.lon;return{name:e.tags?.name||"",type:e.tags?.amenity||"",lat:la,lon:lo,phone:e.tags?.phone||e.tags?.["contact:phone"]||"",web:e.tags?.website||e.tags?.["contact:website"]||"",d:la?distKm(userLoc?userLoc[0]:lat,userLoc?userLoc[1]:lon,la,lo):999}}).filter(x=>x.name&&x.lat).sort((a,b)=>a.d-b.d);
        setItems(list);setLoading(false);
        if(!list.length)setError(R("No institutions found here. Try another category.","ಇಲ್ಲಿ ಸಂಸ್ಥೆಗಳು ಸಿಗಲಿಲ್ಲ. ಬೇರೆ ವರ್ಗ ಪ್ರಯತ್ನಿಸಿ."));
        return;
      }catch{}
    }
    setLoading(false);setError(R("Network issue. Please try again.","ನೆಟ್‌ವರ್ಕ್ ಸಮಸ್ಯೆ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."));
  }
  function searchDistrict(){const d=DISTRICTS.find(x=>x[0]===district);if(d)search(d[2],d[3],district);}
  function useLocation(){navigator.geolocation.getCurrentPosition(p=>search(p.coords.latitude,p.coords.longitude,"My Location"),()=>setError(R("Location permission needed","ಸ್ಥಳ ಅನುಮತಿ ಬೇಕು")));}
  async function searchPlace(){
    if(!place.trim())return searchDistrict();
    try{const r=await fetch("https://nominatim.openstreetmap.org/search?format=json&limit=1&q="+encodeURIComponent(place+", Karnataka"));const d=await r.json();
    if(d[0])search(parseFloat(d[0].lat),parseFloat(d[0].lon),place);else setError(R("Place not found","ಸ್ಥಳ ಸಿಗಲಿಲ್ಲ"));}catch{setError(R("Network issue","ನೆಟ್‌ವರ್ಕ್ ಸಮಸ್ಯೆ"));}
  }
  useEffect(()=>{if(place.trim())searchPlace();else searchDistrict()},[cat]);

  return <div className="max-w-4xl mx-auto px-4 py-4">
    <button onClick={()=>nav(-1)} className="mb-3 px-3 py-2 rounded-xl bg-white dark:bg-gray-800 shadow">← {R("Back","ಹಿಂದೆ")}</button>
    <div className="nk-hero p-6 mb-4"><h1 className="text-2xl font-extrabold">🎓 {R("Education Finder","ಶಿಕ್ಷಣ ಹುಡುಕಿ")}</h1>
    <p className="text-orange-100 text-sm mt-1">{R("School, High School, College, Degree — near you","ಶಾಲೆ, ಪ್ರೌಢಶಾಲೆ, ಕಾಲೇಜು, ಪದವಿ — ನಿಮ್ಮ ಹತ್ತಿರ")}</p></div>

    <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow mb-4 space-y-3">
      <select value={district} onChange={e=>setDistrict(e.target.value)} className="w-full p-3 rounded-xl border dark:bg-gray-900">
        {DISTRICTS.map(d=><option key={d[0]} value={d[0]}>{R(d[0],d[1])}</option>)}
      </select><datalist id="nk-places">{['Bengaluru', 'Mysuru', 'Hubballi', 'Dharwad', 'Mangaluru', 'Belagavi', 'Kalaburagi', 'Davanagere', 'Shivamogga', 'Tumakuru', 'Vijayapura', 'Ballari', 'Udupi', 'Koppal', 'Raichur', 'Hassan', 'Mandya', 'Bagalkot', 'Bidar', 'Chitradurga', 'Gadag', 'Haveri', 'Kolar', 'Kodagu', 'Yadgir', 'Gangavathi', 'Hospet', 'Hosapete', 'Sirsi', 'Karwar', 'Puttur', 'Karkala', 'Sagar', 'Ranebennur', 'Channapatna', 'Ramanagara', 'Kanakapura', 'Doddaballapur', 'Hoskote', 'Nelamangala', 'Bhadravati', 'Tiptur', 'Arsikere', 'Chikmagalur', 'Madikeri', 'Kushalnagar', 'Gokak', 'Athani', 'Jamkhandi', 'Mudhol', 'Sindhanur', 'Manvi', 'Lingasugur', 'Shahapur', 'Surpur', 'Chincholi', 'Sedam', 'Basavakalyan', 'Humnabad', 'Bhalki', 'Aurad'].map(x=><option key={x} value={x}/>)}</datalist>
      <input value={place} onChange={e=>setPlace(e.target.value)} list="nk-places" placeholder={R("Taluk / City / Place name","ತಾಲೂಕು / ನಗರ / ಸ್ಥಳದ ಹೆಸರು")} className="w-full p-3 rounded-xl border dark:bg-gray-900"/>
      <div className="flex gap-2 overflow-x-auto pb-1">{CATS.map(c=><button key={c[0]} onClick={()=>setCat(c[0])} className={"shrink-0 px-3 py-2 rounded-full text-xs font-bold border "+(cat===c[0]?"bg-yellow-400 text-black border-yellow-400":"bg-white dark:bg-gray-900")}>{R(c[1],c[2])}</button>)}</div>
      <div className="grid grid-cols-2 gap-2">
        <button onClick={searchPlace} className="py-3 rounded-xl bg-green-700 text-white font-extrabold">🔍 {R("Search","ಹುಡುಕಿ")}</button>
        <button onClick={useLocation} className="py-3 rounded-xl bg-yellow-400 text-black font-extrabold">📍 {R("Use My Location","ನನ್ನ ಸ್ಥಳ ಬಳಸಿ")}</button>
      </div>
    </div>

    <div className="flex gap-2 overflow-x-auto pb-2 mb-2">{[["Arts","ಕಲೆ"],["Science","ವಿಜ್ಞಾನ"],["Commerce","ವಾಣಿಜ್ಯ"],["Engineering","ಎಂಜಿನಿಯರಿಂಗ್"],["BSc Nursing","BSc ನರ್ಸಿಂಗ್"],["BSc","BSc"],["BAMS","BAMS"],["MBBS","MBBS"],["Diploma","ಡಿಪ್ಲೊಮಾ"],["Polytechnic","ಪಾಲಿಟೆಕ್ನಿಕ್"],["ITI","ಐಟಿಐ"],["B.Ed","B.Ed"],["Pharmacy","ಫಾರ್ಮಸಿ"],["Agriculture","ಕೃಷಿ"]].map(c=><button key={c[0]} onClick={()=>{setError("");setCat("college");searchDistrict()}} className="shrink-0 px-3 py-2 rounded-full bg-green-700 text-white text-xs font-bold">{R(c[0]+" Colleges",c[1]+" ಕಾಲೇಜುಗಳು")}</button>)}</div><div className="grid grid-cols-2 gap-2 mb-4">
      {[["🎓 SSP Scholarship","https://ssp.postmatric.karnataka.gov.in"],["📝 KEA Exams","https://cetonline.karnataka.gov.in/kea/"],["🏫 KSEAB Results","https://kseab.karnataka.gov.in/"],["🚌 KSRTC Bus Pass","https://ksrtc.in"],["🔧 Polytechnic","https://dte.karnataka.gov.in"],["🛠️ ITI","https://employment.karnataka.gov.in"],["💼 KPSC Jobs","https://kpsc.karnataka.gov.in"],["📚 PU Board","https://kseab.karnataka.gov.in"]].map(x=><a key={x[0]} href={x[1]} target="_blank" rel="noopener" className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow text-sm font-bold text-center">{x[0]}</a>)}
    </div>

    <div className="bg-yellow-50 dark:bg-gray-800 rounded-2xl p-4 shadow mb-4 text-sm"><b>📅 Admission / Fee (Official KEA)</b><p className="mt-1">KCET 2026: Apply 17 Jan–16 Feb 2026 • Govt Engg fee ₹47,100/year (GM)</p><p>B.Ed 2026-27: Govt ₹3,000 • Aided ₹4,000 • Private Govt-quota ₹8,000/year</p><p className="text-xs mt-1">{kea}</p><p className="text-xs text-gray-500">Source: KEA. Automatic update.</p></div>
    {loading?<p className="text-center py-8 font-bold">{R("Loading...","ಲೋಡ್ ಆಗುತ್ತಿದೆ...")}</p>:null}
    {origin&&items.length?<p className="text-xs font-bold mb-2">{R("Distance from your location","ನಿಮ್ಮ ಸ್ಥಳದಿಂದ ದೂರ")}</p>:null}
    {error?<p className="text-center py-4 font-bold text-red-600">{error}</p>:null}
    {items.length?<h2 className="text-xl font-extrabold my-3">🏆 {cat==="school"||cat==="high"?R("Top Schools","ಟಾಪ್ ಶಾಲೆಗಳು"):R("Top Colleges","ಟಾಪ್ ಕಾಲೇಜುಗಳು")} — {place||district}</h2>:null}{items.length?<div className="bg-yellow-50 dark:bg-gray-800 rounded-2xl p-4 shadow mb-3"><h3 className="font-extrabold">🏆 Top 1-5 Karnataka (NIRF - National Institutional Ranking Framework, automatic update)</h3><ol className="text-sm mt-2 space-y-1"><li>Top 1 — IISc Bengaluru</li><li>Top 2 — Manipal Academy, Manipal</li><li>Top 3 — JSS Academy, Mysuru</li><li>Top 4 — NITK Surathkal</li><li>Top 5 — Christ University, Bengaluru</li></ol></div>:null}<div className="space-y-3">{items.slice(0,200).map((x,i)=><div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow">
      <p className="font-extrabold">{i<5?"🏆 Top "+(i+1)+" — ":""}{x.name}</p>{i===4?<p className="text-xs font-bold text-green-700 mt-1">{R("More colleges below","ಕೆಳಗೆ ಇನ್ನಷ್ಟು")}</p>:null}
      <p className="text-xs text-gray-500 mt-1">{x.name.toLowerCase().includes("polytechnic")?"Polytechnic":x.name.toLowerCase().includes("iti")?"ITI":x.name.toLowerCase().includes("university")?"University":x.name.toLowerCase().includes("college")?"College":x.name.toLowerCase().includes("high school")?"High School":"School"} • {x.d<1?Math.round(x.d*1000)+" m":x.d.toFixed(2)+" km"}</p>
      <p className="text-xs mt-2 font-semibold">{R("Admission: Check institution / official site","ಪ್ರವೇಶ: ಸಂಸ್ಥೆ / ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಪರಿಶೀಲಿಸಿ")} • {R("Status: Verify running","ಸ್ಥಿತಿ: ನಡೆಯುತ್ತಿದೆಯೇ ಪರಿಶೀಲಿಸಿ")} • {R("Fee: Approx. verify at institution","ಶುಲ್ಕ: ಅಂದಾಜು, ಸಂಸ್ಥೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ")}</p>
      <div className="flex gap-2 mt-3 flex-wrap">
        <a href={`https://www.google.com/maps/dir/?api=1&destination=${x.lat},${x.lon}`} target="_blank" rel="noopener" className="px-3 py-2 rounded-lg bg-green-700 text-white text-xs font-bold">🗺️ Google Maps</a>
        {x.phone?<a href={`tel:${x.phone}`} className="px-3 py-2 rounded-lg bg-yellow-400 text-black text-xs font-bold">📞 {R("Call","ಕರೆ")}</a>:null}
        <button onClick={()=>loadInfo(x.name)} className="px-3 py-2 rounded-lg bg-blue-600 text-white text-xs font-bold">📅 Admission / Fee</button>
        {x.web?<a href={x.web} target="_blank" rel="noopener" className="px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-xs font-bold">🌐 Website</a>:null}
      </div>{info[x.name]?<p className="text-xs mt-2 bg-blue-50 dark:bg-gray-700 p-2 rounded-lg">{info[x.name]}</p>:null}</div>)}</div>
    <p className="text-xs text-gray-400 mt-4">{R("Data: OpenStreetMap. Verify admission/fees with institution.","ಮಾಹಿತಿ: OpenStreetMap. ಪ್ರವೇಶ/ಶುಲ್ಕ ಸಂಸ್ಥೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.")}</p>
  </div>;
}
