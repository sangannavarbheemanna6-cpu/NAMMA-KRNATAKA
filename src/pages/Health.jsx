
import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  HiArrowLeft,
  HiSearch,
  HiLocationMarker,
  HiPhone,
  HiGlobeAlt,
  HiRefresh,
  HiHeart,
  HiPlus,
  HiChevronDown,
  HiExternalLink,
  HiMap,
  HiOfficeBuilding,
  HiShieldCheck,
  HiExclamation,
  HiInformationCircle,
  HiScale,
  HiClock,
  HiX,
  HiFilter,
  HiOutlineClipboardList
} from "react-icons/hi";
import { useNavigate } from "react-router-dom";

// ============================================================
// NAMMA KARNATAKA — HEALTH PAGE
// Real OpenStreetMap data | Kannada + English
// No additional package required
// ============================================================

const DISTRICTS = [
  { id: "bagalkot", en: "Bagalkot", kn: "ಬಾಗಲಕೋಟೆ", lat: 16.18, lon: 75.69 },
  { id: "ballari", en: "Ballari", kn: "ಬಳ್ಳಾರಿ", lat: 15.14, lon: 76.92 },
  { id: "belagavi", en: "Belagavi", kn: "ಬೆಳಗಾವಿ", lat: 15.85, lon: 74.50 },
  { id: "bengaluru-rural", en: "Bengaluru Rural", kn: "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ", lat: 13.29, lon: 77.55 },
  { id: "bengaluru-urban", en: "Bengaluru Urban", kn: "ಬೆಂಗಳೂರು ನಗರ", lat: 12.97, lon: 77.59 },
  { id: "bidar", en: "Bidar", kn: "ಬೀದರ್", lat: 17.91, lon: 77.52 },
  { id: "chamarajanagar", en: "Chamarajanagar", kn: "ಚಾಮರಾಜನಗರ", lat: 11.92, lon: 76.94 },
  { id: "chikkaballapur", en: "Chikkaballapur", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ", lat: 13.43, lon: 77.73 },
  { id: "chikkamagaluru", en: "Chikkamagaluru", kn: "ಚಿಕ್ಕಮಗಳೂರು", lat: 13.32, lon: 75.77 },
  { id: "chitradurga", en: "Chitradurga", kn: "ಚಿತ್ರದುರ್ಗ", lat: 14.23, lon: 76.40 },
  { id: "dakshina-kannada", en: "Dakshina Kannada", kn: "ದಕ್ಷಿಣ ಕನ್ನಡ", lat: 12.87, lon: 74.88 },
  { id: "davanagere", en: "Davanagere", kn: "ದಾವಣಗೆರೆ", lat: 14.46, lon: 75.92 },
  { id: "dharwad", en: "Dharwad", kn: "ಧಾರವಾಡ", lat: 15.46, lon: 75.01 },
  { id: "gadag", en: "Gadag", kn: "ಗದಗ", lat: 15.43, lon: 75.63 },
  { id: "hassan", en: "Hassan", kn: "ಹಾಸನ", lat: 13.00, lon: 76.10 },
  { id: "haveri", en: "Haveri", kn: "ಹಾವೇರಿ", lat: 14.79, lon: 75.40 },
  { id: "kalaburagi", en: "Kalaburagi", kn: "ಕಲಬುರಗಿ", lat: 17.33, lon: 76.83 },
  { id: "kodagu", en: "Kodagu", kn: "ಕೊಡಗು", lat: 12.42, lon: 75.74 },
  { id: "kolar", en: "Kolar", kn: "ಕೋಲಾರ", lat: 13.13, lon: 78.13 },
  { id: "koppal", en: "Koppal", kn: "ಕೊಪ್ಪಳ", lat: 15.35, lon: 76.15 },
  { id: "mandya", en: "Mandya", kn: "ಮಂಡ್ಯ", lat: 12.52, lon: 76.90 },
  { id: "mysuru", en: "Mysuru", kn: "ಮೈಸೂರು", lat: 12.30, lon: 76.64 },
  { id: "raichur", en: "Raichur", kn: "ರಾಯಚೂರು", lat: 16.21, lon: 77.35 },
  { id: "ramanagara", en: "Ramanagara", kn: "ರಾಮನಗರ", lat: 12.72, lon: 77.28 },
  { id: "shivamogga", en: "Shivamogga", kn: "ಶಿವಮೊಗ್ಗ", lat: 13.93, lon: 75.57 },
  { id: "tumakuru", en: "Tumakuru", kn: "ತುಮಕೂರು", lat: 13.34, lon: 77.10 },
  { id: "udupi", en: "Udupi", kn: "ಉಡುಪಿ", lat: 13.34, lon: 74.75 },
  { id: "uttara-kannada", en: "Uttara Kannada", kn: "ಉತ್ತರ ಕನ್ನಡ", lat: 14.80, lon: 74.13 },
  { id: "vijayanagara", en: "Vijayanagara", kn: "ವಿಜಯನಗರ", lat: 15.27, lon: 76.39 },
  { id: "vijayapura", en: "Vijayapura", kn: "ವಿಜಯಪುರ", lat: 16.83, lon: 75.71 },
  { id: "yadgir", en: "Yadgir", kn: "ಯಾದಗಿರಿ", lat: 16.77, lon: 77.13 }
];

const CATEGORIES = [
  { id: "all", en: "All facilities", kn: "ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು", icon: "🏥" },
  { id: "hospital", en: "Hospitals", kn: "ಆಸ್ಪತ್ರೆಗಳು", icon: "🏥" },
  { id: "clinic", en: "Clinics", kn: "ಕ್ಲಿನಿಕ್‌ಗಳು", icon: "🩺" },
  { id: "pharmacy", en: "Medical stores", kn: "ಮೆಡಿಕಲ್ ಸ್ಟೋರ್‌ಗಳು", icon: "💊" },
  { id: "diagnostic", en: "Diagnostic centres", kn: "ಡಯಾಗ್ನೋಸ್ಟಿಕ್ ಕೇಂದ್ರಗಳು", icon: "🧪" },
  { id: "doctor", en: "Doctors & dentists", kn: "ವೈದ್ಯರು ಮತ್ತು ದಂತ ವೈದ್ಯರು", icon: "👨‍⚕️" }
];

const OVERPASS_SERVERS = [
  "https://overpass-api.de/api/interpreter",
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter"
];

const TEXT = {
  en: {
    title: "Health Services",
    subtitle: "Find healthcare near you in Karnataka",
    district: "Select District",
    category: "Facility Type",
    search: "Search hospital, clinic or area...",
    searchBtn: "Search",
    all: "All",
    government: "Government",
    private: "Private",
    unknown: "Not specified",
    results: "Facilities found",
    loading: "Finding healthcare facilities...",
    loadingHint: "Searching OpenStreetMap data. This may take a few seconds.",
    noResults: "No facilities found",
    noResultsHint: "Try another category or district. OpenStreetMap may not have complete local listings.",
    retry: "Try Again",
    directions: "Directions",
    details: "View on OpenStreetMap",
    map: "Map",
    list: "List",
    bmi: "BMI Calculator",
    firstAid: "First Aid",
    allDistricts: "Choose a district",
    dataNote: "Data source: OpenStreetMap contributors. Listings may be incomplete or outdated. Call the facility before visiting.",
    emergency: "Emergency help",
    emergencyText: "For an ambulance call 108. For all-emergency assistance call 112.",
    height: "Height (cm)",
    weight: "Weight (kg)",
    calculate: "Calculate BMI",
    bmiResult: "Your BMI",
    normal: "Normal range",
    under: "Underweight",
    over: "Overweight",
    obese: "Obesity range",
    bmiHint: "BMI is a screening measure, not a medical diagnosis.",
    firstAidTitle: "Basic First Aid",
    burn: "Burns",
    burnText: "Cool the burn under cool running water for 20 minutes. Do not use ice, butter or toothpaste. Cover loosely with a clean non-fluffy dressing. Get urgent medical help for serious burns.",
    heart: "Possible heart attack",
    heartText: "Call 112 or 108 immediately. Keep the person resting and follow the emergency operator's instructions. Do not give medicines unless advised by a medical professional.",
    snake: "Snake bite",
    snakeText: "Keep the person calm and still. Immobilise the bitten limb and remove tight jewellery. Get to a hospital urgently. Do not cut, suck, ice or tie a tourniquet around the bite.",
    bleeding: "Heavy bleeding",
    bleedingText: "Apply firm, continuous pressure with a clean cloth or dressing. Call emergency services for severe bleeding. Do not remove an object embedded in the wound.",
    unconscious: "Unresponsive person",
    unconsciousText: "Call emergency services. If the person is not breathing normally and you are trained, begin CPR and use an AED if available. Follow the emergency operator's instructions.",
    fever: "Fever",
    feverText: "Rest and drink fluids. Seek medical help for difficulty breathing, confusion, seizures, severe dehydration or other worrying symptoms. Babies under 3 months with fever need urgent medical assessment.",
    disclaimer: "First-aid information is general guidance and does not replace professional medical care.",
    phoneUnavailable: "Phone number not listed",
    addressUnavailable: "Address not listed",
    ownershipNote: "Ownership is shown only when tagged in OpenStreetMap.",
    selectFirst: "Please select a district",
    networkError: "Could not connect to the map data service. Please try again.",
    showMore: "Show more",
    clear: "Clear",
    filter: "Ownership"
  },
  kn: {
    title: "ಆರೋಗ್ಯ ಸೇವೆಗಳು",
    subtitle: "ಕರ್ನಾಟಕದಲ್ಲಿ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಿ",
    district: "ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ",
    category: "ಕೇಂದ್ರದ ವಿಧ",
    search: "ಆಸ್ಪತ್ರೆ, ಕ್ಲಿನಿಕ್ ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ...",
    searchBtn: "ಹುಡುಕಿ",
    all: "ಎಲ್ಲಾ",
    government: "ಸರ್ಕಾರಿ",
    private: "ಖಾಸಗಿ",
    unknown: "ಮಾಹಿತಿ ಲಭ್ಯವಿಲ್ಲ",
    results: "ಕೇಂದ್ರಗಳು ಕಂಡುಬಂದಿವೆ",
    loading: "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    loadingHint: "OpenStreetMap ಮಾಹಿತಿಯನ್ನು ಹುಡುಕಲಾಗುತ್ತಿದೆ. ಸ್ವಲ್ಪ ಸಮಯ ಕಾಯಿರಿ.",
    noResults: "ಯಾವುದೇ ಕೇಂದ್ರಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    noResultsHint: "ಬೇರೆ ವಿಭಾಗ ಅಥವಾ ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. OpenStreetMap ನಲ್ಲಿ ಎಲ್ಲಾ ಸ್ಥಳಗಳ ಮಾಹಿತಿ ಇರದೇ ಇರಬಹುದು.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    directions: "ದಾರಿ ತೋರಿಸಿ",
    details: "OpenStreetMap ನಲ್ಲಿ ನೋಡಿ",
    map: "ನಕ್ಷೆ",
    list: "ಪಟ್ಟಿ",
    bmi: "BMI ಲೆಕ್ಕಾಚಾರ",
    firstAid: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
    allDistricts: "ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ",
    dataNote: "ಮಾಹಿತಿ ಮೂಲ: OpenStreetMap. ಮಾಹಿತಿ ಅಪೂರ್ಣ ಅಥವಾ ಹಳೆಯದಾಗಿರಬಹುದು. ಹೋಗುವ ಮೊದಲು ಕೇಂದ್ರಕ್ಕೆ ಕರೆ ಮಾಡಿ.",
    emergency: "ತುರ್ತು ಸಹಾಯ",
    emergencyText: "ಆಂಬ್ಯುಲೆನ್ಸ್‌ಗೆ 108 ಕರೆ ಮಾಡಿ. ಎಲ್ಲಾ ತುರ್ತು ಸಹಾಯಕ್ಕೆ 112 ಕರೆ ಮಾಡಿ.",
    height: "ಎತ್ತರ (ಸೆಂ.ಮೀ.)",
    weight: "ತೂಕ (ಕೆ.ಜಿ.)",
    calculate: "BMI ಲೆಕ್ಕಹಾಕಿ",
    bmiResult: "ನಿಮ್ಮ BMI",
    normal: "ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ",
    under: "ಕಡಿಮೆ ತೂಕ",
    over: "ಅಧಿಕ ತೂಕ",
    obese: "ಸ್ಥೂಲಕಾಯ ವ್ಯಾಪ್ತಿ",
    bmiHint: "BMI ಒಂದು ಪ್ರಾಥಮಿಕ ಸೂಚಕ ಮಾತ್ರ; ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.",
    firstAidTitle: "ಮೂಲಭೂತ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
    burn: "ಸುಟ್ಟ ಗಾಯಗಳು",
    burnText: "ಸುಟ್ಟ ಭಾಗವನ್ನು 20 ನಿಮಿಷಗಳ ಕಾಲ ತಂಪಾದ ಹರಿಯುವ ನೀರಿನ ಕೆಳಗೆ ಇಡಿ. ಐಸ್, ಬೆಣ್ಣೆ ಅಥವಾ ಟೂತ್‌ಪೇಸ್ಟ್ ಹಚ್ಚಬೇಡಿ. ಸ್ವಚ್ಛವಾದ ಸಡಿಲ ಡ್ರೆಸ್ಸಿಂಗ್‌ನಿಂದ ಮುಚ್ಚಿ. ಗಂಭೀರ ಸುಟ್ಟ ಗಾಯಗಳಿಗೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    heart: "ಹೃದಯಾಘಾತದ ಅನುಮಾನ",
    heartText: "ತಕ್ಷಣ 112 ಅಥವಾ 108 ಕರೆ ಮಾಡಿ. ವ್ಯಕ್ತಿಯನ್ನು ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಇರಿಸಿ ಮತ್ತು ತುರ್ತು ಸೇವೆಯ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ. ವೈದ್ಯಕೀಯ ಸಿಬ್ಬಂದಿ ಸೂಚಿಸದೆ ಔಷಧಿ ನೀಡಬೇಡಿ.",
    snake: "ಹಾವು ಕಡಿತ",
    snakeText: "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿರಿಸಿ, ಚಲನೆ ಕಡಿಮೆ ಮಾಡಿ. ಕಚ್ಚಿದ ಅಂಗವನ್ನು ಸ್ಥಿರವಾಗಿರಿಸಿ; ಬಿಗಿಯಾದ ಆಭರಣ ತೆಗೆದುಹಾಕಿ. ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ. ಗಾಯ ಕತ್ತರಿಸುವುದು, ವಿಷ ಹೀರುವುದು, ಐಸ್ ಇಡುವುದು ಅಥವಾ ಬಿಗಿಯಾಗಿ ಕಟ್ಟುವುದು ಬೇಡ.",
    bleeding: "ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವ",
    bleedingText: "ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆಯಿಂದ ಗಾಯದ ಮೇಲೆ ನಿರಂತರವಾಗಿ ಗಟ್ಟಿಯಾಗಿ ಒತ್ತಡ ಹಾಕಿ. ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ. ಗಾಯದಲ್ಲಿ ಸಿಲುಕಿರುವ ವಸ್ತುವನ್ನು ತೆಗೆಯಬೇಡಿ.",
    unconscious: "ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲದ ವ್ಯಕ್ತಿ",
    unconsciousText: "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ. ವ್ಯಕ್ತಿ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡದಿದ್ದರೆ ಮತ್ತು ನಿಮಗೆ ತರಬೇತಿ ಇದ್ದರೆ CPR ಪ್ರಾರಂಭಿಸಿ; AED ಇದ್ದರೆ ಬಳಸಿ. ತುರ್ತು ಸೇವೆಯ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ.",
    fever: "ಜ್ವರ",
    feverText: "ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ದ್ರವಾಹಾರ ಸೇವಿಸಿ. ಉಸಿರಾಟದ ತೊಂದರೆ, ಗೊಂದಲ, ಸೆಳೆತ ಅಥವಾ ತೀವ್ರ ನಿರ್ಜಲೀಕರಣವಿದ್ದರೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ. 3 ತಿಂಗಳಿಗಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಮಗುವಿಗೆ ಜ್ವರ ಬಂದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಅಗತ್ಯ.",
    disclaimer: "ಈ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾಹಿತಿ ಸಾಮಾನ್ಯ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    phoneUnavailable: "ಫೋನ್ ಸಂಖ್ಯೆ ಲಭ್ಯವಿಲ್ಲ",
    addressUnavailable: "ವಿಳಾಸ ಲಭ್ಯವಿಲ್ಲ",
    ownershipNote: "OpenStreetMap ನಲ್ಲಿ ನಮೂದಿಸಿರುವ ಮಾಲೀಕತ್ವದ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ.",
    selectFirst: "ದಯವಿಟ್ಟು ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    networkError: "ಮ್ಯಾಪ್ ಮಾಹಿತಿ ಸೇವೆಗೆ ಸಂಪರ್ಕ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    showMore: "ಇನ್ನಷ್ಟು ತೋರಿಸಿ",
    clear: "ಅಳಿಸಿ",
    filter: "ಮಾಲೀಕತ್ವ"
  }
};

function getFacilityType(tags = {}) {
  const amenity = tags.amenity || "";
  const healthcare = tags.healthcare || "";

  if (amenity === "hospital" || healthcare === "hospital") return "hospital";
  if (amenity === "pharmacy" || healthcare === "pharmacy") return "pharmacy";
  if (amenity === "doctors" || amenity === "dentist" || healthcare === "doctor" || healthcare === "dentist") return "doctor";
  if (
    healthcare === "laboratory" ||
    healthcare === "diagnostics" ||
    healthcare === "radiology" ||
    healthcare === "sample_collection"
  ) return "diagnostic";
  if (amenity === "clinic" || healthcare === "clinic" || healthcare === "health_centre") return "clinic";

  return "clinic";
}

function getOwnership(tags = {}) {
  const values = [
    tags.ownership,
    tags["operator:type"],
    tags.operator,
    tags.owner
  ].filter(Boolean).join(" ").toLowerCase();

  if (
    values.includes("government") ||
    values.includes("govt") ||
    values.includes("public") ||
    values.includes("municipal") ||
    values.includes("corporation") ||
    values.includes("karnataka state")
  ) return "government";

  if (
    values.includes("private") ||
    values.includes("trust") ||
    values.includes("company")
  ) return "private";

  return "unknown";
}

function getCoordinates(element) {
  if (element.lat && element.lon) {
    return { lat: element.lat, lon: element.lon };
  }
  if (element.center?.lat && element.center?.lon) {
    return { lat: element.center.lat, lon: element.center.lon };
  }
  return null;
}

function makeOverpassQuery(district) {
  // Approximate search rectangle around the selected district centre.
  // This is not an official district boundary.
  const south = district.lat - 0.30;
  const north = district.lat + 0.30;
  const west = district.lon - 0.34;
  const east = district.lon + 0.34;
  const bbox = `${south},${west},${north},${east}`;

  return `
    [out:json][timeout:25];
    (
      nwr["amenity"="hospital"](${bbox});
      nwr["healthcare"="hospital"](${bbox});
      nwr["amenity"="clinic"](${bbox});
      nwr["healthcare"="clinic"](${bbox});
      nwr["healthcare"="health_centre"](${bbox});
      nwr["amenity"="pharmacy"](${bbox});
      nwr["healthcare"="pharmacy"](${bbox});
      nwr["amenity"="doctors"](${bbox});
      nwr["amenity"="dentist"](${bbox});
      nwr["healthcare"="doctor"](${bbox});
      nwr["healthcare"="dentist"](${bbox});
      nwr["healthcare"="laboratory"](${bbox});
      nwr["healthcare"="diagnostics"](${bbox});
      nwr["healthcare"="radiology"](${bbox});
      nwr["healthcare"="sample_collection"](${bbox});
    );
    out center tags;
  `;
}

async function fetchFacilities(district) {
  const query = makeOverpassQuery(district);
  let lastError = null;

  for (const server of OVERPASS_SERVERS) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 26000);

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
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      clearTimeout(timeout);

      return (data.elements || [])
        .map((element) => {
          const tags = element.tags || {};
          const coordinates = getCoordinates(element);
          if (!coordinates) return null;

          const name = tags.name || tags["name:en"] || tags["name:kn"] || "";

          return {
            id: `${element.type}-${element.id}`,
            osmType: element.type,
            osmId: element.id,
            name: name || "Unnamed facility",
            type: getFacilityType(tags),
            ownership: getOwnership(tags),
            address: [
              tags["addr:housenumber"],
              tags["addr:street"],
              tags["addr:suburb"],
              tags["addr:city"] || tags["addr:district"]
            ].filter(Boolean).join(", "),
            phone: tags.phone || tags["contact:phone"] || tags["contact:mobile"] || "",
            website: tags.website || tags["contact:website"] || "",
            openingHours: tags.opening_hours || "",
            lat: coordinates.lat,
            lon: coordinates.lon,
            tags
          };
        })
        .filter(Boolean);
    } catch (error) {
      lastError = error;
      clearTimeout(timeout);
    }
  }

  throw lastError || new Error("All map data servers are unavailable");
}

export default function Health() {
  const navigate = useNavigate();
  const requestId = useRef(0);

  const [lang, setLang] = useState(
    () => localStorage.getItem("nk_lang") === "kn" ? "kn" : "en"
  );

  const [activeTab, setActiveTab] = useState("finder");
  const [districtId, setDistrictId] = useState("");
  const [category, setCategory] = useState("all");
  const [ownershipFilter, setOwnershipFilter] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [viewMode, setViewMode] = useState("list");
  const [showAll, setShowAll] = useState(false);

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const t = TEXT[lang];
  const selectedDistrict = DISTRICTS.find(d => d.id === districtId);

  useEffect(() => {
    const handleLanguage = () => {
      const saved = localStorage.getItem("nk_lang");
      setLang(saved === "kn" ? "kn" : "en");
    };

    window.addEventListener("languagechange", handleLanguage);
    window.addEventListener("storage", handleLanguage);

    return () => {
      window.removeEventListener("languagechange", handleLanguage);
      window.removeEventListener("storage", handleLanguage);
    };
  }, []);

  const doSearch = useCallback(async (district) => {
    if (!district) {
      setError(t.selectFirst);
      return;
    }

    const currentRequest = ++requestId.current;
    setLoading(true);
    setError("");
    setSearched(true);
    setShowAll(false);

    try {
      const results = await fetchFacilities(district);

      if (currentRequest !== requestId.current) return;

      const unique = Array.from(
        new Map(results.map(item => [item.id, item])).values()
      );

      unique.sort((a, b) => {
        const aNamed = a.name === "Unnamed facility" ? 1 : 0;
        const bNamed = b.name === "Unnamed facility" ? 1 : 0;
        return aNamed - bNamed || a.name.localeCompare(b.name);
      });

      setFacilities(unique);
    } catch (err) {
      if (currentRequest !== requestId.current) return;
      console.error("Health Finder error:", err);
      setFacilities([]);
      setError(t.networkError);
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }, [t.selectFirst, t.networkError]);

  useEffect(() => {
    if (!districtId) return;
    const district = DISTRICTS.find(d => d.id === districtId);
    if (district) doSearch(district);
  }, [districtId, doSearch]);

  const filteredFacilities = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return facilities.filter(item => {
      const categoryMatch = category === "all" || item.type === category;
      const ownershipMatch =
        ownershipFilter === "all" || item.ownership === ownershipFilter;

      const searchMatch = !query || [
        item.name,
        item.address,
        item.phone,
        item.tags?.operator,
        item.tags?.["name:kn"],
        item.tags?.["name:en"]
      ].filter(Boolean).join(" ").toLowerCase().includes(query);

      return categoryMatch && ownershipMatch && searchMatch;
    });
  }, [facilities, category, ownershipFilter, searchText]);

  const visibleFacilities = showAll
    ? filteredFacilities
    : filteredFacilities.slice(0, 30);

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!h || !w || h < 50 || h > 250 || w < 2 || w > 400) {
      setBmi({ error: true });
      return;
    }

    const value = w / ((h / 100) ** 2);
    let status = "normal";

    if (value < 18.5) status = "under";
    else if (value < 25) status = "normal";
    else if (value < 30) status = "over";
    else status = "obese";

    setBmi({ value: value.toFixed(1), status });
  };

  const openDirections = (item) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const openOSM = (item) => {
    window.open(
      `https://www.openstreetmap.org/${item.osmType}/${item.osmId}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const getCategoryName = (type) => {
    const found = CATEGORIES.find(c => c.id === type);
    return found ? found[lang] : type;
  };

  const getOwnershipName = (value) => {
    if (value === "government") return t.government;
    if (value === "private") return t.private;
    return t.unknown;
  };

  const ownershipColor = (value) => {
    if (value === "government") return "bg-green-100 text-green-800";
    if (value === "private") return "bg-blue-100 text-blue-800";
    return "bg-gray-100 text-gray-600";
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-10">

      {/* HEADER */}
      <div className="bg-gradient-to-br from-emerald-700 to-teal-800 text-white px-4 pt-5 pb-7 rounded-b-[28px] shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center"
            aria-label="Go back"
          >
            <HiArrowLeft size={22} />
          </button>

          <div className="text-sm font-semibold bg-white/15 px-3 py-2 rounded-full">
            NAMMA KARNATAKA
          </div>

          <button
            onClick={() => {
              const next = lang === "en" ? "kn" : "en";
              setLang(next);
              localStorage.setItem("nk_lang", next);
            }}
            className="text-sm font-bold border border-white/40 rounded-full px-3 py-2"
          >
            {lang === "en" ? "ಕನ್ನಡ" : "English"}
          </button>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
            <HiHeart size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{t.title}</h1>
            <p className="text-sm text-emerald-100 mt-1">{t.subtitle}</p>
          </div>
        </div>

        <div className="mt-5 bg-white/10 rounded-xl p-3 flex items-start gap-2">
          <HiExclamation className="mt-0.5 flex-shrink-0" size={18} />
          <div>
            <p className="font-bold text-sm">{t.emergency}</p>
            <p className="text-xs text-emerald-50 mt-1">{t.emergencyText}</p>
          </div>
        </div>
      </div>

      {/* TABS */}
      <div className="px-4 mt-5">
        <div className="grid grid-cols-3 gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
          {[
            { id: "finder", label: lang === "en" ? "Find Care" : "ಆರೋಗ್ಯ ಕೇಂದ್ರ", icon: <HiSearch /> },
            { id: "bmi", label: t.bmi, icon: <HiScale /> },
            { id: "firstaid", label: t.firstAid, icon: <HiShieldCheck /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-xl py-3 px-1 text-xs font-bold flex flex-col items-center gap-1.5 ${
                activeTab === tab.id
                  ? "bg-emerald-700 text-white shadow"
                  : "text-slate-500"
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* HEALTH FACILITY FINDER */}
      {activeTab === "finder" && (
        <div className="px-4 mt-5">

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
            <label className="block text-sm font-bold mb-2">
              {t.district}
            </label>

            <div className="relative">
              <select
                value={districtId}
                onChange={e => {
                  setDistrictId(e.target.value);
                  setFacilities([]);
                  setSearched(false);
                  setError("");
                }}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 pr-10 text-sm outline-none focus:border-emerald-600"
              >
                <option value="">{t.allDistricts}</option>
                {DISTRICTS.map(d => (
                  <option key={d.id} value={d.id}>
                    {lang === "en" ? d.en : d.kn}
                  </option>
                ))}
              </select>
              <HiChevronDown className="absolute right-3 top-4 text-slate-500 pointer-events-none" />
            </div>

            <label className="block text-sm font-bold mt-4 mb-2">
              {t.category}
            </label>

            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-xl border p-2 text-center text-xs font-semibold min-h-[76px] flex flex-col items-center justify-center gap-1 ${
                    category === cat.id
                      ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                      : "border-slate-100 bg-slate-50 text-slate-600"
                  }`}
                >
                  <span className="text-xl">{cat.icon}</span>
                  <span>{cat[lang]}</span>
                </button>
              ))}
            </div>

            <div className="relative mt-4">
              <HiSearch className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="text"
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                placeholder={t.search}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-3 text-sm outline-none focus:border-emerald-600"
              />
              {searchText && (
                <button
                  onClick={() => setSearchText("")}
                  className="absolute right-3 top-3.5 text-slate-400"
                >
                  <HiX size={18} />
                </button>
              )}
            </div>

            <button
              onClick={() => selectedDistrict && doSearch(selectedDistrict)}
              disabled={!selectedDistrict || loading}
              className="w-full mt-4 bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white rounded-xl py-3.5 font-bold flex items-center justify-center gap-2"
            >
              {loading ? <HiRefresh className="animate-spin" /> : <HiSearch />}
              {loading ? t.loading : t.searchBtn}
            </button>
          </div>

          {/* RESULTS */}
          <div className="mt-5">
            {loading && (
              <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
                <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-700 rounded-full animate-spin mx-auto mb-4" />
                <p className="font-bold text-slate-700">{t.loading}</p>
                <p className="text-xs text-slate-500 mt-2">{t.loadingHint}</p>
              </div>
            )}

            {!loading && error && (
              <div className="bg-white rounded-2xl p-6 text-center border border-red-100">
                <HiExclamation size={34} className="text-red-500 mx-auto mb-2" />
                <p className="font-bold text-slate-800">{error}</p>
                <button
                  onClick={() => selectedDistrict && doSearch(selectedDistrict)}
                  className="mt-4 bg-emerald-700 text-white px-5 py-2.5 rounded-xl text-sm font-bold"
                >
                  <HiRefresh className="inline mr-1" /> {t.retry}
                </button>
              </div>
            )}

            {!loading && !error && searched && (
              <>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h2 className="font-bold text-lg">
                      {filteredFacilities.length} {t.results}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {selectedDistrict?.[lang]}
                    </p>
                  </div>

                  <div className="flex bg-white rounded-lg border p-1">
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded-md ${viewMode === "list" ? "bg-emerald-100 text-emerald-800" : "text-slate-500"}`}
                    >
                      <HiOutlineClipboardList size={19} />
                    </button>
                    <button
                      onClick={() => setViewMode("map")}
                      className={`p-2 rounded-md ${viewMode === "map" ? "bg-emerald-100 text-emerald-800" : "text-slate-500"}`}
                    >
                      <HiMap size={19} />
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-3 mb-3 border border-slate-100">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-600">
                    <HiFilter /> {t.filter}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {[
                      { id: "all", label: t.all },
                      { id: "government", label: t.government },
                      { id: "private", label: t.private },
                      { id: "unknown", label: t.unknown }
                    ].map(option => (
                      <button
                        key={option.id}
                        onClick={() => setOwnershipFilter(option.id)}
                        className={`text-xs px-3 py-2 rounded-full border ${
                          ownershipFilter === option.id
                            ? "bg-emerald-700 text-white border-emerald-700"
                            : "bg-slate-50 text-slate-600 border-slate-200"
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {filteredFacilities.length === 0 ? (
                  <div className="bg-white rounded-2xl p-7 text-center">
                    <HiOfficeBuilding size={38} className="mx-auto text-slate-300 mb-3" />
                    <h3 className="font-bold">{t.noResults}</h3>
                    <p className="text-sm text-slate-500 mt-2">{t.noResultsHint}</p>
                  </div>
                ) : viewMode === "map" ? (
                  <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                    <iframe
                      title="Healthcare facilities map"
                      src={`https://www.openstreetmap.org/export/embed.html?bbox=${selectedDistrict.lon - 0.12}%2C${selectedDistrict.lat - 0.12}%2C${selectedDistrict.lon + 0.12}%2C${selectedDistrict.lat + 0.12}&layer=mapnik`}
                      className="w-full h-72 border-0"
                      loading="lazy"
                    />
                    <p className="text-xs text-slate-500 p-3">
                      {lang === "en"
                        ? "Map shows the selected district area. Open a facility's directions for its exact location."
                        : "ನಕ್ಷೆಯಲ್ಲಿ ಆಯ್ದ ಜಿಲ್ಲೆಯ ಪ್ರದೇಶವನ್ನು ತೋರಿಸಲಾಗಿದೆ. ನಿಖರ ಸ್ಥಳಕ್ಕಾಗಿ ಕೇಂದ್ರದ ದಾರಿ ಆಯ್ಕೆಮಾಡಿ."}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {visibleFacilities.map(item => (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
                      >
                        <div className="flex gap-3">
                          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0">
                            {item.type === "pharmacy" ? "💊" :
                              item.type === "diagnostic" ? "🧪" :
                              item.type === "doctor" ? "🩺" : "🏥"}
                          </div>

                          <div className="min-w-0 flex-1">
                            <h3 className="font-bold text-slate-800 leading-snug">
                              {item.name}
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">
                              {getCategoryName(item.type)}
                            </p>
                            <span className={`inline-block mt-2 text-[10px] font-bold px-2.5 py-1 rounded-full ${ownershipColor(item.ownership)}`}>
                              {getOwnershipName(item.ownership)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-3 space-y-2">
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <HiLocationMarker className="text-emerald-700 flex-shrink-0 mt-0.5" />
                            <span>
                              {item.address || t.addressUnavailable}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-slate-600">
                            <HiPhone className="text-emerald-700 flex-shrink-0" />
                            {item.phone ? (
                              <a href={`tel:${item.phone}`} className="text-emerald-700 font-semibold">
                                {item.phone}
                              </a>
                            ) : t.phoneUnavailable}
                          </div>

                          {item.openingHours && (
                            <div className="flex items-start gap-2 text-xs text-slate-600">
                              <HiClock className="text-emerald-700 flex-shrink-0 mt-0.5" />
                              <span>{item.openingHours}</span>
                            </div>
                          )}

                          {item.website && (
                            <div className="flex items-center gap-2 text-xs">
                              <HiGlobeAlt className="text-emerald-700" />
                              <a
                                href={item.website.startsWith("http") ? item.website : `https://${item.website}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-blue-700 underline break-all"
                              >
                                {item.website}
                              </a>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-4">
                          <button
                            onClick={() => openDirections(item)}
                            className="bg-emerald-700 text-white rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                          >
                            <HiLocationMarker size={16} />
                            {t.directions}
                          </button>
                          <button
                            onClick={() => openOSM(item)}
                            className="bg-slate-100 text-slate-700 rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                          >
                            <HiExternalLink size={16} />
                            {t.details}
                          </button>
                        </div>
                      </div>
                    ))}

                    {filteredFacilities.length > 30 && (
                      <button
                        onClick={() => setShowAll(!showAll)}
                        className="w-full bg-white border border-emerald-200 text-emerald-800 rounded-xl py-3 font-bold text-sm"
                      >
                        {showAll ? (lang === "en" ? "Show less" : "ಕಡಿಮೆ ತೋರಿಸಿ") : t.showMore}
                      </button>
                    )}
                  </div>
                )}

                <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-2">
                  <HiInformationCircle className="text-amber-700 flex-shrink-0" size={18} />
                  <p className="text-[11px] text-amber-900 leading-relaxed">
                    {t.dataNote}
                  </p>
                </div>
                <p className="text-[10px] text-slate-400 text-center mt-2">
                  {t.ownershipNote}
                </p>
              </>
            )}

            {!loading && !error && !searched && (
              <div className="bg-white rounded-2xl p-7 text-center shadow-sm">
                <div className="text-5xl mb-3">🏥</div>
                <h3 className="font-bold text-slate-800">
                  {lang === "en" ? "Find healthcare facilities" : "ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಿ"}
                </h3>
                <p className="text-sm text-slate-500 mt-2">
                  {lang === "en"
                    ? "Select a district to search hospitals, clinics, pharmacies and diagnostic centres."
                    : "ಆಸ್ಪತ್ರೆಗಳು, ಕ್ಲಿನಿಕ್‌ಗಳು, ಮೆಡಿಕಲ್ ಸ್ಟೋರ್‌ಗಳು ಮತ್ತು ಡಯಾಗ್ನೋಸ್ಟಿಕ್ ಕೇಂದ್ರಗಳನ್ನು ಹುಡುಕಲು ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* BMI CALCULATOR */}
      {activeTab === "bmi" && (
        <div className="px-4 mt-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <HiScale size={30} />
            </div>

            <h2 className="text-xl font-bold">{t.bmi}</h2>
            <p className="text-sm text-slate-500 mt-1">
              {lang === "en" ? "Enter your height and weight." : "ನಿಮ್ಮ ಎತ್ತರ ಮತ್ತು ತೂಕ ನಮೂದಿಸಿ."}
            </p>

            <label className="block text-sm font-bold mt-5 mb-2">{t.height}</label>
            <input
              type="number"
              inputMode="decimal"
              value={height}
              onChange={e => setHeight(e.target.value)}
              placeholder="e.g. 170"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-emerald-600"
            />

            <label className="block text-sm font-bold mt-4 mb-2">{t.weight}</label>
            <input
              type="number"
              inputMode="decimal"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              placeholder="e.g. 65"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-emerald-600"
            />

            <button
              onClick={calculateBMI}
              className="w-full mt-5 bg-emerald-700 text-white rounded-xl py-3.5 font-bold"
            >
              {t.calculate}
            </button>

            {bmi && (
              <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-100 p-5 text-center">
                {bmi.error ? (
                  <p className="text-red-600 font-semibold">
                    {lang === "en"
                      ? "Enter valid height and weight."
                      : "ಸರಿಯಾದ ಎತ್ತರ ಮತ್ತು ತೂಕ ನಮೂದಿಸಿ."}
                  </p>
                ) : (
                  <>
                    <p className="text-sm text-emerald-800 font-semibold">{t.bmiResult}</p>
                    <p className="text-4xl font-extrabold text-emerald-800 mt-2">{bmi.value}</p>
                    <p className="font-bold text-emerald-900 mt-2">{t[bmi.status]}</p>
                  </>
                )}
              </div>
            )}

            <p className="text-xs text-slate-500 mt-4">{t.bmiHint}</p>
          </div>
        </div>
      )}

      {/* FIRST AID */}
      {activeTab === "firstaid" && (
        <div className="px-4 mt-5">
          <div className="bg-red-50 border border-red-100 rounded-2xl p-4 mb-4">
            <div className="flex gap-2 items-center text-red-700 font-bold">
              <HiExclamation size={22} />
              {t.emergency}
            </div>
            <p className="text-sm text-red-800 mt-2">{t.emergencyText}</p>
          </div>

          <h2 className="font-bold text-lg mb-3">{t.firstAidTitle}</h2>

          <div className="space-y-3">
            {[
              { id: "burn", icon: "🔥" },
              { id: "heart", icon: "❤️" },
              { id: "snake", icon: "🐍" },
              { id: "bleeding", icon: "🩹" },
              { id: "unconscious", icon: "🚑" },
              { id: "fever", icon: "🌡️" }
            ].map(item => (
              <div key={item.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <h3 className="font-bold">{t[item.id]}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t[`${item.id}Text`]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3">
            <p className="text-xs text-amber-900 leading-relaxed">
              <HiInformationCircle className="inline mr-1" />
              {t.disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <div className="px-4 mt-8 text-center">
        <div className="flex items-center justify-center gap-1 text-emerald-700 font-bold text-sm">
          <HiHeart />
          NAMMA KARNATAKA
        </div>
        <p className="text-[10px] text-slate-400 mt-1">
          {lang === "en"
            ? "Healthcare information for the people of Karnataka"
            : "ಕರ್ನಾಟಕದ ಜನರಿಗಾಗಿ ಆರೋಗ್ಯ ಮಾಹಿತಿ"}
        </p>
      </div>
    </div>
  );
}
