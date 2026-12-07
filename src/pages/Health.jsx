
import React, { useState, useMemo, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  HiArrowLeft, HiSearch, HiLocationMarker, HiPhone,
  HiGlobeAlt, HiRefresh, HiHeart, HiChevronDown,
  HiExternalLink, HiMap, HiOfficeBuilding, HiShieldCheck,
  HiExclamation, HiInformationCircle, HiScale, HiClock,
  HiX, HiFilter, HiOutlineClipboardList
} from "react-icons/hi";

// =====================================================
// NAMMA KARNATAKA — HEALTH FINDER
// OpenStreetMap + GPS + Kannada / English
// =====================================================

const DISTRICTS = [
  { id: "bagalkot", en: "Bagalkot", kn: "ಬಾಗಲಕೋಟೆ", osm: "Bagalkot", lat: 16.18, lon: 75.69 },
  { id: "ballari", en: "Ballari", kn: "ಬಳ್ಳಾರಿ", osm: "Ballari", lat: 15.14, lon: 76.92 },
  { id: "belagavi", en: "Belagavi", kn: "ಬೆಳಗಾವಿ", osm: "Belagavi", lat: 15.85, lon: 74.50 },
  { id: "bengaluru-rural", en: "Bengaluru Rural", kn: "ಬೆಂಗಳೂರು ಗ್ರಾಮಾಂತರ", osm: "Bengaluru Rural", lat: 13.29, lon: 77.55 },
  { id: "bengaluru-urban", en: "Bengaluru Urban", kn: "ಬೆಂಗಳೂರು ನಗರ", osm: "Bengaluru Urban", lat: 12.97, lon: 77.59 },
  { id: "bidar", en: "Bidar", kn: "ಬೀದರ್", osm: "Bidar", lat: 17.91, lon: 77.52 },
  { id: "chamarajanagar", en: "Chamarajanagar", kn: "ಚಾಮರಾಜನಗರ", osm: "Chamarajanagar", lat: 11.92, lon: 76.94 },
  { id: "chikkaballapur", en: "Chikkaballapur", kn: "ಚಿಕ್ಕಬಳ್ಳಾಪುರ", osm: "Chikkaballapur", lat: 13.43, lon: 77.73 },
  { id: "chikkamagaluru", en: "Chikkamagaluru", kn: "ಚಿಕ್ಕಮಗಳೂರು", osm: "Chikkamagaluru", lat: 13.32, lon: 75.77 },
  { id: "chitradurga", en: "Chitradurga", kn: "ಚಿತ್ರದುರ್ಗ", osm: "Chitradurga", lat: 14.23, lon: 76.40 },
  { id: "dakshina-kannada", en: "Dakshina Kannada", kn: "ದಕ್ಷಿಣ ಕನ್ನಡ", osm: "Dakshina Kannada", lat: 12.87, lon: 74.88 },
  { id: "davanagere", en: "Davanagere", kn: "ದಾವಣಗೆರೆ", osm: "Davanagere", lat: 14.46, lon: 75.92 },
  { id: "dharwad", en: "Dharwad", kn: "ಧಾರವಾಡ", osm: "Dharwad", lat: 15.46, lon: 75.01 },
  { id: "gadag", en: "Gadag", kn: "ಗದಗ", osm: "Gadag", lat: 15.43, lon: 75.63 },
  { id: "hassan", en: "Hassan", kn: "ಹಾಸನ", osm: "Hassan", lat: 13.00, lon: 76.10 },
  { id: "haveri", en: "Haveri", kn: "ಹಾವೇರಿ", osm: "Haveri", lat: 14.79, lon: 75.40 },
  { id: "kalaburagi", en: "Kalaburagi", kn: "ಕಲಬುರಗಿ", osm: "Kalaburagi", lat: 17.33, lon: 76.83 },
  { id: "kodagu", en: "Kodagu", kn: "ಕೊಡಗು", osm: "Kodagu", lat: 12.42, lon: 75.74 },
  { id: "kolar", en: "Kolar", kn: "ಕೋಲಾರ", osm: "Kolar", lat: 13.13, lon: 78.13 },
  { id: "koppal", en: "Koppal", kn: "ಕೊಪ್ಪಳ", osm: "Koppal", lat: 15.35, lon: 76.15 },
  { id: "mandya", en: "Mandya", kn: "ಮಂಡ್ಯ", osm: "Mandya", lat: 12.52, lon: 76.90 },
  { id: "mysuru", en: "Mysuru", kn: "ಮೈಸೂರು", osm: "Mysuru", lat: 12.30, lon: 76.64 },
  { id: "raichur", en: "Raichur", kn: "ರಾಯಚೂರು", osm: "Raichur", lat: 16.21, lon: 77.35 },
  { id: "ramanagara", en: "Ramanagara", kn: "ರಾಮನಗರ", osm: "Ramanagara", lat: 12.72, lon: 77.28 },
  { id: "shivamogga", en: "Shivamogga", kn: "ಶಿವಮೊಗ್ಗ", osm: "Shivamogga", lat: 13.93, lon: 75.57 },
  { id: "tumakuru", en: "Tumakuru", kn: "ತುಮಕೂರು", osm: "Tumakuru", lat: 13.34, lon: 77.10 },
  { id: "udupi", en: "Udupi", kn: "ಉಡುಪಿ", osm: "Udupi", lat: 13.34, lon: 74.75 },
  { id: "uttara-kannada", en: "Uttara Kannada", kn: "ಉತ್ತರ ಕನ್ನಡ", osm: "Uttara Kannada", lat: 14.80, lon: 74.13 },
  { id: "vijayanagara", en: "Vijayanagara", kn: "ವಿಜಯನಗರ", osm: "Vijayanagara", lat: 15.27, lon: 76.39 },
  { id: "vijayapura", en: "Vijayapura", kn: "ವಿಜಯಪುರ", osm: "Vijayapura", lat: 16.83, lon: 75.71 },
  { id: "yadgir", en: "Yadgir", kn: "ಯಾದಗಿರಿ", osm: "Yadgir", lat: 16.77, lon: 77.13 }
];

const CATEGORIES = [
  { id: "all", en: "All facilities", kn: "ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು", icon: "🏥" },
  { id: "hospital", en: "Hospitals", kn: "ಆಸ್ಪತ್ರೆಗಳು", icon: "🏥" },
  { id: "clinic", en: "Clinics", kn: "ಕ್ಲಿನಿಕ್‌ಗಳು", icon: "🩺" },
  { id: "pharmacy", en: "Medical stores", kn: "ಮೆಡಿಕಲ್ ಸ್ಟೋರ್‌ಗಳು", icon: "💊" },
  { id: "diagnostic", en: "Diagnostic", kn: "ಪರೀಕ್ಷಾ ಕೇಂದ್ರಗಳು", icon: "🧪" },
  { id: "doctor", en: "Doctors", kn: "ವೈದ್ಯರು", icon: "👨‍⚕️" }
];

const SERVERS = [
  "https://overpass.kumi.systems/api/interpreter",
  "https://overpass.private.coffee/api/interpreter",
  "https://overpass-api.de/api/interpreter"
];

const TXT = {
  en: {
    title: "Health Services",
    subtitle: "Healthcare information across Karnataka",
    district: "Select District",
    choose: "Choose a district",
    category: "Healthcare Category",
    search: "Search hospital, clinic or area...",
    searchBtn: "Find Healthcare",
    myLocation: "Use My Location",
    gettingLocation: "Getting your location...",
    locationFound: "Showing facilities near your location",
    locationError: "Unable to get your location. Allow location permission and try again.",
    locationUnsupported: "Location is not supported by this device or browser.",
    loading: "Searching OpenStreetMap...",
    loadingHint: "Connecting to available map servers. Please wait.",
    retry: "Try Again",
    results: "Facilities found",
    noResults: "No facilities found",
    noResultsHint: "Try another category or search area. OpenStreetMap may not contain every facility.",
    government: "Government",
    private: "Private",
    unknown: "Not specified",
    ownership: "Ownership",
    all: "All",
    directions: "Directions",
    details: "OSM Details",
    map: "Map",
    list: "List",
    phoneMissing: "Phone number not listed",
    addressMissing: "Address not listed",
    dataNote: "Source: OpenStreetMap contributors. Data may be incomplete or outdated. Confirm details before visiting.",
    ownershipNote: "Government/private status is shown only when recorded in OpenStreetMap.",
    emergency: "Emergency assistance",
    emergencyText: "Ambulance: 108 | All emergencies: 112",
    bmi: "BMI Calculator",
    firstAid: "First Aid",
    height: "Height (cm)",
    weight: "Weight (kg)",
    calculate: "Calculate BMI",
    bmiResult: "Your BMI",
    under: "Underweight",
    normal: "Normal range",
    over: "Overweight",
    obese: "Obesity range",
    bmiHint: "BMI is a screening measure, not a medical diagnosis.",
    firstAidTitle: "Basic First Aid",
    burn: "Burns",
    burnText: "Cool the burn under cool running water for 20 minutes. Do not use ice, butter or toothpaste. Cover loosely with a clean dressing. Seek medical help for serious burns.",
    heart: "Possible heart attack",
    heartText: "Call 112 or 108 immediately. Keep the person resting and follow the emergency operator's instructions. Do not give medicines unless advised by a medical professional.",
    snake: "Snake bite",
    snakeText: "Keep the person calm and still. Immobilise the bitten limb and remove tight jewellery. Get to a hospital urgently. Do not cut, suck, ice or tie a tourniquet around the bite.",
    bleeding: "Heavy bleeding",
    bleedingText: "Apply firm, continuous pressure with a clean cloth. Call emergency services for severe bleeding. Do not remove an object embedded in the wound.",
    unconscious: "Unresponsive person",
    unconsciousText: "Call emergency services. If the person is not breathing normally and you are trained, begin CPR and use an AED if available. Follow the operator's instructions.",
    fever: "Fever",
    feverText: "Rest and drink fluids. Seek medical help for breathing difficulty, confusion, seizures or severe dehydration. Babies under 3 months with fever need urgent medical assessment.",
    disclaimer: "First-aid information is general guidance and does not replace professional medical care.",
    networkError: "All map servers are currently unavailable. Please try again shortly.",
    selectDistrict: "Please select a district first.",
    showMore: "Show more",
    showLess: "Show less",
    unnamed: "Name not listed",
    location: "Your location"
  },
  kn: {
    title: "ಆರೋಗ್ಯ ಸೇವೆಗಳು",
    subtitle: "ಕರ್ನಾಟಕದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳ ಮಾಹಿತಿ",
    district: "ಜಿಲ್ಲೆ ಆಯ್ಕೆಮಾಡಿ",
    choose: "ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
    category: "ಆರೋಗ್ಯ ಕೇಂದ್ರದ ವಿಧ",
    search: "ಆಸ್ಪತ್ರೆ, ಕ್ಲಿನಿಕ್ ಅಥವಾ ಪ್ರದೇಶ ಹುಡುಕಿ...",
    searchBtn: "ಹುಡುಕಿ",
    myLocation: "ನನ್ನ ಸ್ಥಳ ಬಳಸಿ",
    gettingLocation: "ನಿಮ್ಮ ಸ್ಥಳ ಪಡೆಯಲಾಗುತ್ತಿದೆ...",
    locationFound: "ನಿಮ್ಮ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರಗಳು",
    locationError: "ನಿಮ್ಮ ಸ್ಥಳ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. Location permission ನೀಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    locationUnsupported: "ಈ ಸಾಧನದಲ್ಲಿ Location ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ.",
    loading: "OpenStreetMap ಹುಡುಕಲಾಗುತ್ತಿದೆ...",
    loadingHint: "ಲಭ್ಯವಿರುವ ಮ್ಯಾಪ್ ಸರ್ವರ್‌ಗಳಿಗೆ ಸಂಪರ್ಕಿಸಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಕಾಯಿರಿ.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    results: "ಕೇಂದ್ರಗಳು ಕಂಡುಬಂದಿವೆ",
    noResults: "ಯಾವುದೇ ಕೇಂದ್ರಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
    noResultsHint: "ಬೇರೆ ವಿಭಾಗ ಅಥವಾ ಪ್ರದೇಶ ಪ್ರಯತ್ನಿಸಿ. OpenStreetMap ನಲ್ಲಿ ಎಲ್ಲಾ ಕೇಂದ್ರಗಳ ಮಾಹಿತಿ ಇರದೇ ಇರಬಹುದು.",
    government: "ಸರ್ಕಾರಿ",
    private: "ಖಾಸಗಿ",
    unknown: "ಮಾಹಿತಿ ಇಲ್ಲ",
    ownership: "ಮಾಲೀಕತ್ವ",
    all: "ಎಲ್ಲಾ",
    directions: "ದಾರಿ ತೋರಿಸಿ",
    details: "OSM ವಿವರಗಳು",
    map: "ನಕ್ಷೆ",
    list: "ಪಟ್ಟಿ",
    phoneMissing: "ಫೋನ್ ಸಂಖ್ಯೆ ಇಲ್ಲ",
    addressMissing: "ವಿಳಾಸ ಇಲ್ಲ",
    dataNote: "ಮಾಹಿತಿ ಮೂಲ: OpenStreetMap. ಮಾಹಿತಿ ಅಪೂರ್ಣ ಅಥವಾ ಹಳೆಯದಾಗಿರಬಹುದು. ಭೇಟಿ ನೀಡುವ ಮೊದಲು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    ownershipNote: "OpenStreetMap ನಲ್ಲಿ ದಾಖಲಾದ ಮಾಲೀಕತ್ವದ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ.",
    emergency: "ತುರ್ತು ಸಹಾಯ",
    emergencyText: "ಆಂಬ್ಯುಲೆನ್ಸ್: 108 | ಎಲ್ಲಾ ತುರ್ತು ಸಹಾಯ: 112",
    bmi: "BMI ಲೆಕ್ಕಾಚಾರ",
    firstAid: "ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
    height: "ಎತ್ತರ (ಸೆಂ.ಮೀ.)",
    weight: "ತೂಕ (ಕೆ.ಜಿ.)",
    calculate: "BMI ಲೆಕ್ಕಹಾಕಿ",
    bmiResult: "ನಿಮ್ಮ BMI",
    under: "ಕಡಿಮೆ ತೂಕ",
    normal: "ಸಾಮಾನ್ಯ ವ್ಯಾಪ್ತಿ",
    over: "ಅಧಿಕ ತೂಕ",
    obese: "ಸ್ಥೂಲಕಾಯ ವ್ಯಾಪ್ತಿ",
    bmiHint: "BMI ಪ್ರಾಥಮಿಕ ಸೂಚಕ ಮಾತ್ರ; ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.",
    firstAidTitle: "ಮೂಲಭೂತ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ",
    burn: "ಸುಟ್ಟ ಗಾಯಗಳು",
    burnText: "ಸುಟ್ಟ ಭಾಗವನ್ನು 20 ನಿಮಿಷ ತಂಪಾದ ಹರಿಯುವ ನೀರಿನ ಕೆಳಗೆ ಇಡಿ. ಐಸ್, ಬೆಣ್ಣೆ ಅಥವಾ ಟೂತ್‌ಪೇಸ್ಟ್ ಹಚ್ಚಬೇಡಿ. ಸ್ವಚ್ಛವಾದ ಸಡಿಲ ಬಟ್ಟೆಯಿಂದ ಮುಚ್ಚಿ. ಗಂಭೀರ ಗಾಯಗಳಿಗೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ.",
    heart: "ಹೃದಯಾಘಾತದ ಅನುಮಾನ",
    heartText: "ತಕ್ಷಣ 112 ಅಥವಾ 108 ಕರೆ ಮಾಡಿ. ವ್ಯಕ್ತಿಯನ್ನು ವಿಶ್ರಾಂತಿಯಲ್ಲಿ ಇರಿಸಿ. ತುರ್ತು ಸೇವೆಯ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ. ವೈದ್ಯಕೀಯ ಸಿಬ್ಬಂದಿ ಸೂಚಿಸದೆ ಔಷಧಿ ನೀಡಬೇಡಿ.",
    snake: "ಹಾವು ಕಡಿತ",
    snakeText: "ವ್ಯಕ್ತಿಯನ್ನು ಶಾಂತವಾಗಿರಿಸಿ, ಚಲನೆ ಕಡಿಮೆ ಮಾಡಿ. ಕಚ್ಚಿದ ಅಂಗವನ್ನು ಸ್ಥಿರವಾಗಿರಿಸಿ. ಬಿಗಿಯಾದ ಆಭರಣ ತೆಗೆದುಹಾಕಿ. ತಕ್ಷಣ ಆಸ್ಪತ್ರೆಗೆ ಕರೆದೊಯ್ಯಿರಿ. ಗಾಯ ಕತ್ತರಿಸುವುದು, ವಿಷ ಹೀರುವುದು ಅಥವಾ ಬಿಗಿಯಾಗಿ ಕಟ್ಟುವುದು ಬೇಡ.",
    bleeding: "ಹೆಚ್ಚಿನ ರಕ್ತಸ್ರಾವ",
    bleedingText: "ಸ್ವಚ್ಛವಾದ ಬಟ್ಟೆಯಿಂದ ಗಾಯದ ಮೇಲೆ ನಿರಂತರವಾಗಿ ಒತ್ತಡ ಹಾಕಿ. ತೀವ್ರ ರಕ್ತಸ್ರಾವವಿದ್ದರೆ ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ. ಗಾಯದಲ್ಲಿ ಸಿಲುಕಿರುವ ವಸ್ತುವನ್ನು ತೆಗೆಯಬೇಡಿ.",
    unconscious: "ಪ್ರತಿಕ್ರಿಯೆ ಇಲ್ಲದ ವ್ಯಕ್ತಿ",
    unconsciousText: "ತುರ್ತು ಸೇವೆಗೆ ಕರೆ ಮಾಡಿ. ವ್ಯಕ್ತಿ ಸಾಮಾನ್ಯವಾಗಿ ಉಸಿರಾಡದಿದ್ದರೆ ಮತ್ತು ನಿಮಗೆ ತರಬೇತಿ ಇದ್ದರೆ CPR ಪ್ರಾರಂಭಿಸಿ; AED ಇದ್ದರೆ ಬಳಸಿ. ತುರ್ತು ಸೇವೆಯ ಸೂಚನೆಗಳನ್ನು ಅನುಸರಿಸಿ.",
    fever: "ಜ್ವರ",
    feverText: "ವಿಶ್ರಾಂತಿ ಪಡೆಯಿರಿ ಮತ್ತು ದ್ರವಾಹಾರ ಸೇವಿಸಿ. ಉಸಿರಾಟದ ತೊಂದರೆ, ಗೊಂದಲ, ಸೆಳೆತ ಅಥವಾ ತೀವ್ರ ನಿರ್ಜಲೀಕರಣವಿದ್ದರೆ ವೈದ್ಯಕೀಯ ಸಹಾಯ ಪಡೆಯಿರಿ. 3 ತಿಂಗಳಿಗಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನ ಮಗುವಿಗೆ ಜ್ವರ ಬಂದರೆ ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ಪರೀಕ್ಷೆ ಅಗತ್ಯ.",
    disclaimer: "ಈ ಮಾಹಿತಿ ಸಾಮಾನ್ಯ ಪ್ರಥಮ ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ವೈದ್ಯಕೀಯ ಚಿಕಿತ್ಸೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",
    networkError: "ಎಲ್ಲಾ ಮ್ಯಾಪ್ ಸರ್ವರ್‌ಗಳು ಸದ್ಯ ಲಭ್ಯವಿಲ್ಲ. ಸ್ವಲ್ಪ ಸಮಯದ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    selectDistrict: "ದಯವಿಟ್ಟು ಮೊದಲು ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    showMore: "ಇನ್ನಷ್ಟು ತೋರಿಸಿ",
    showLess: "ಕಡಿಮೆ ತೋರಿಸಿ",
    unnamed: "ಹೆಸರು ಲಭ್ಯವಿಲ್ಲ",
    location: "ನಿಮ್ಮ ಸ್ಥಳ"
  }
};

// ---------------- OSM QUERY ----------------

function facilityType(tags = {}) {
  const a = tags.amenity || "";
  const h = tags.healthcare || "";

  if (a === "hospital" || h === "hospital") return "hospital";
  if (a === "pharmacy" || h === "pharmacy") return "pharmacy";
  if (
    a === "doctors" || a === "dentist" ||
    h === "doctor" || h === "dentist"
  ) return "doctor";
  if (
    ["laboratory", "diagnostics", "radiology", "sample_collection"].includes(h)
  ) return "diagnostic";
  return "clinic";
}

function ownershipType(tags = {}) {
  const value = [
    tags.ownership,
    tags["operator:type"],
    tags.operator,
    tags.owner
  ].filter(Boolean).join(" ").toLowerCase();

  if (/government|govt|public|municipal|karnataka state/.test(value)) {
    return "government";
  }
  if (/private|trust|company/.test(value)) {
    return "private";
  }
  return "unknown";
}

function coordinatesOf(element) {
  if (Number.isFinite(element.lat) && Number.isFinite(element.lon)) {
    return { lat: element.lat, lon: element.lon };
  }
  if (
    Number.isFinite(element.center?.lat) &&
    Number.isFinite(element.center?.lon)
  ) {
    return { lat: element.center.lat, lon: element.center.lon };
  }
  return null;
}

function facilityQuery(areaFilter) {
  return `
    [out:json][timeout:25];
    (
      nwr["amenity"="hospital"]${areaFilter};
      nwr["healthcare"="hospital"]${areaFilter};
      nwr["amenity"="clinic"]${areaFilter};
      nwr["healthcare"="clinic"]${areaFilter};
      nwr["healthcare"="health_centre"]${areaFilter};
      nwr["amenity"="pharmacy"]${areaFilter};
      nwr["healthcare"="pharmacy"]${areaFilter};
      nwr["amenity"="doctors"]${areaFilter};
      nwr["amenity"="dentist"]${areaFilter};
      nwr["healthcare"="doctor"]${areaFilter};
      nwr["healthcare"="dentist"]${areaFilter};
      nwr["healthcare"="laboratory"]${areaFilter};
      nwr["healthcare"="diagnostics"]${areaFilter};
      nwr["healthcare"="radiology"]${areaFilter};
      nwr["healthcare"="sample_collection"]${areaFilter};
    );
    out center tags;
  `;
}

function districtAreaQuery(district) {
  const name = district.osm.replace(/"/g, '\\"');
  return `
    [out:json][timeout:25];
    area["name"="Karnataka"]["boundary"="administrative"]["admin_level"="4"]->.state;
    area["name"="${name}"]["boundary"="administrative"](area.state)->.district;
    (
      nwr["amenity"="hospital"](area.district);
      nwr["healthcare"="hospital"](area.district);
      nwr["amenity"="clinic"](area.district);
      nwr["healthcare"="clinic"](area.district);
      nwr["healthcare"="health_centre"](area.district);
      nwr["amenity"="pharmacy"](area.district);
      nwr["healthcare"="pharmacy"](area.district);
      nwr["amenity"="doctors"](area.district);
      nwr["amenity"="dentist"](area.district);
      nwr["healthcare"="doctor"](area.district);
      nwr["healthcare"="dentist"](area.district);
      nwr["healthcare"="laboratory"](area.district);
      nwr["healthcare"="diagnostics"](area.district);
      nwr["healthcare"="radiology"](area.district);
      nwr["healthcare"="sample_collection"](area.district);
    );
    out center tags;
  `;
}

function toFacilities(elements) {
  const unique = new Map();

  for (const element of elements || []) {
    const tags = element.tags || {};
    const point = coordinatesOf(element);
    if (!point) continue;

    const item = {
      id: `${element.type}-${element.id}`,
      osmType: element.type,
      osmId: element.id,
      name:
        tags.name ||
        tags["name:en"] ||
        tags["name:kn"] ||
        "",
      type: facilityType(tags),
      ownership: ownershipType(tags),
      address: [
        tags["addr:housenumber"],
        tags["addr:street"],
        tags["addr:suburb"],
        tags["addr:city"] || tags["addr:district"]
      ].filter(Boolean).join(", "),
      phone: tags.phone || tags["contact:phone"] || tags["contact:mobile"] || "",
      website: tags.website || tags["contact:website"] || "",
      hours: tags.opening_hours || "",
      lat: point.lat,
      lon: point.lon,
      tags
    };

    unique.set(item.id, item);
  }

  return [...unique.values()].sort((a, b) => {
    if (!a.name && b.name) return 1;
    if (a.name && !b.name) return -1;
    return a.name.localeCompare(b.name);
  });
}

async function askOverpass(query) {
  const errors = [];

  for (const server of SERVERS) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 28000);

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
        throw new Error(`HTTP ${response.status}`);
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
      errors.push(error?.message || "Connection error");
    } finally {
      clearTimeout(timeout);
    }
  }

  throw new Error(errors.join(" / "));
}

async function searchDistrict(district) {
  // First try the actual OSM administrative district boundary.
  try {
    const areaResults = await askOverpass(districtAreaQuery(district));
    if (areaResults.length > 0) return toFacilities(areaResults);
  } catch (error) {
    console.warn("District boundary search unavailable; trying fallback:", error);
  }

  // Fallback: approximate area around the district centre.
  const south = district.lat - 0.42;
  const north = district.lat + 0.42;
  const west = district.lon - 0.45;
  const east = district.lon + 0.45;
  const bbox = `(${south},${west},${north},${east})`;

  const results = await askOverpass(facilityQuery(bbox));
  return toFacilities(results);
}

async function searchNearby(lat, lon) {
  // Roughly 11 km around the GPS location.
  const south = lat - 0.10;
  const north = lat + 0.10;
  const west = lon - 0.11;
  const east = lon + 0.11;
  const bbox = `(${south},${west},${north},${east})`;

  const results = await askOverpass(facilityQuery(bbox));
  return toFacilities(results);
}

// ---------------- MAIN PAGE ----------------

export default function Health() {
  const navigate = useNavigate();
  const requestNumber = useRef(0);

  const [lang, setLang] = useState(
    () => localStorage.getItem("nk_lang") === "kn" ? "kn" : "en"
  );

  const [tab, setTab] = useState("finder");
  const [districtId, setDistrictId] = useState("");
  const [category, setCategory] = useState("all");
  const [ownership, setOwnership] = useState("all");
  const [searchText, setSearchText] = useState("");

  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [view, setView] = useState("list");
  const [showAll, setShowAll] = useState(false);

  const [locationMode, setLocationMode] = useState(false);
  const [myPosition, setMyPosition] = useState(null);
  const [locationBusy, setLocationBusy] = useState(false);

  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const t = TXT[lang];
  const selectedDistrict = DISTRICTS.find(d => d.id === districtId);

  useEffect(() => {
    const updateLanguage = () => {
      setLang(localStorage.getItem("nk_lang") === "kn" ? "kn" : "en");
    };

    window.addEventListener("languagechange", updateLanguage);
    window.addEventListener("storage", updateLanguage);

    return () => {
      window.removeEventListener("languagechange", updateLanguage);
      window.removeEventListener("storage", updateLanguage);
    };
  }, []);

  // Prevent older requests from overwriting newer results.
  const runSearch = async (searchFunction) => {
    const thisRequest = ++requestNumber.current;

    setLoading(true);
    setError("");
    setSearched(true);
    setFacilities([]);
    setShowAll(false);

    try {
      const results = await searchFunction();

      if (thisRequest !== requestNumber.current) return;

      setFacilities(results);
    } catch (err) {
      if (thisRequest !== requestNumber.current) return;

      console.error("Health Finder:", err);
      setError(t.networkError);
      setFacilities([]);
    } finally {
      if (thisRequest === requestNumber.current) {
        setLoading(false);
      }
    }
  };

  const handleDistrictSearch = () => {
    if (!selectedDistrict) {
      setError(t.selectDistrict);
      return;
    }

    setLocationMode(false);
    setMyPosition(null);
    runSearch(() => searchDistrict(selectedDistrict));
  };

  const handleMyLocation = () => {
    if (!navigator.geolocation) {
      setError(t.locationUnsupported);
      return;
    }

    setLocationBusy(true);
    setError("");

    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        setMyPosition({ lat, lon });
        setLocationMode(true);
        setDistrictId("");
        setLocationBusy(false);

        runSearch(() => searchNearby(lat, lon));
      },
      geoError => {
        setLocationBusy(false);
        console.error("GPS error:", geoError);

        if (geoError.code === 1) {
          setError(
            lang === "en"
              ? "Location permission was denied. Allow location access in your phone settings and try again."
              : "Location ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಮೊಬೈಲ್ Settings ನಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
          );
        } else if (geoError.code === 2) {
          setError(
            lang === "en"
              ? "Your current location could not be detected. Turn on GPS and try again."
              : "ನಿಮ್ಮ ಸ್ಥಳ ಪತ್ತೆಯಾಗಲಿಲ್ಲ. GPS ಆನ್ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ."
          );
        } else {
          setError(t.locationError);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 18000,
        maximumAge: 60000
      }
    );
  };

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    return facilities.filter(item => {
      const categoryMatch = category === "all" || item.type === category;
      const ownershipMatch = ownership === "all" || item.ownership === ownership;

      const searchMatch = !q || [
        item.name,
        item.address,
        item.phone,
        item.tags?.operator,
        item.tags?.["name:kn"],
        item.tags?.["name:en"]
      ].filter(Boolean).join(" ").toLowerCase().includes(q);

      return categoryMatch && ownershipMatch && searchMatch;
    });
  }, [facilities, category, ownership, searchText]);

  const visible = showAll ? filtered : filtered.slice(0, 30);

  const directions = item => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${item.lat},${item.lon}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const osmDetails = item => {
    window.open(
      `https://www.openstreetmap.org/${item.osmType}/${item.osmId}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!h || !w || h < 50 || h > 250 || w < 2 || w > 400) {
      setBmi({ error: true });
      return;
    }

    const value = w / ((h / 100) ** 2);
    const status =
      value < 18.5 ? "under" :
      value < 25 ? "normal" :
      value < 30 ? "over" : "obese";

    setBmi({ value: value.toFixed(1), status });
  };

  const categoryName = type => {
    const item = CATEGORIES.find(c => c.id === type);
    return item ? item[lang] : type;
  };

  const ownershipName = value => {
    if (value === "government") return t.government;
    if (value === "private") return t.private;
    return t.unknown;
  };

  const changeLanguage = () => {
    const next = lang === "en" ? "kn" : "en";
    setLang(next);
    localStorage.setItem("nk_lang", next);
  };

  const clearResults = () => {
    requestNumber.current++;
    setFacilities([]);
    setSearched(false);
    setLoading(false);
    setError("");
    setLocationMode(false);
    setMyPosition(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 pb-10">

      {/* HEADER */}
      <header className="bg-gradient-to-br from-emerald-700 to-teal-900 text-white px-4 pt-5 pb-7 rounded-b-[28px] shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center"
          >
            <HiArrowLeft size={22} />
          </button>

          <span className="text-xs font-bold tracking-wide bg-white/15 px-3 py-2 rounded-full">
            NAMMA KARNATAKA
          </span>

          <button
            onClick={changeLanguage}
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

        <div className="mt-5 bg-white/10 rounded-xl p-3 flex items-center gap-3">
          <HiExclamation size={23} className="flex-shrink-0" />
          <div>
            <p className="font-bold text-sm">{t.emergency}</p>
            <p className="text-xs text-emerald-50 mt-1">{t.emergencyText}</p>
          </div>
        </div>
      </header>

      {/* TABS */}
      <div className="px-4 mt-5">
        <div className="grid grid-cols-3 gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-100">
          {[
            { id: "finder", label: lang === "en" ? "Find Care" : "ಆರೋಗ್ಯ ಕೇಂದ್ರ", icon: <HiSearch /> },
            { id: "bmi", label: t.bmi, icon: <HiScale /> },
            { id: "firstaid", label: t.firstAid, icon: <HiShieldCheck /> }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-xl py-3 px-1 text-xs font-bold flex flex-col items-center gap-1.5 ${
                tab === item.id
                  ? "bg-emerald-700 text-white shadow"
                  : "text-slate-500"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* FINDER */}
      {tab === "finder" && (
        <main className="px-4 mt-5">

          {/* GPS BUTTON */}
          <button
            onClick={handleMyLocation}
            disabled={locationBusy || loading}
            className="w-full bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white rounded-2xl p-4 flex items-center gap-3 shadow-sm"
          >
            <span className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
              {locationBusy
                ? <HiRefresh size={23} className="animate-spin" />
                : <HiLocationMarker size={25} />}
            </span>
            <span className="text-left flex-1">
              <span className="block font-bold">
                {locationBusy ? t.gettingLocation : t.myLocation}
              </span>
              <span className="block text-xs text-emerald-100 mt-1">
                {lang === "en"
                  ? "Find hospitals and clinics near your GPS location"
                  : "ನಿಮ್ಮ GPS ಸ್ಥಳದ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗಳನ್ನು ಹುಡುಕಿ"}
              </span>
            </span>
            <HiChevronDown className="-rotate-90" size={20} />
          </button>

          {/* DISTRICT SEARCH */}
          <div className="bg-white rounded-2xl p-4 mt-4 shadow-sm border border-slate-100">
            <label className="block text-sm font-bold mb-2">{t.district}</label>

            <div className="relative">
              <select
                value={districtId}
                onChange={e => {
                  setDistrictId(e.target.value);
                  clearResults();
                }}
                className="w-full appearance-none bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 pr-10 text-sm outline-none focus:border-emerald-600"
              >
                <option value="">{t.choose}</option>
                {DISTRICTS.map(d => (
                  <option key={d.id} value={d.id}>
                    {d[lang]}
                  </option>
                ))}
              </select>
              <HiChevronDown className="absolute right-3 top-4 text-slate-500 pointer-events-none" />
            </div>

            <label className="block text-sm font-bold mt-4 mb-2">{t.category}</label>

            <div className="grid grid-cols-3 gap-2">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`rounded-xl border p-2 min-h-[75px] text-center text-xs font-semibold flex flex-col items-center justify-center gap-1 ${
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
              onClick={handleDistrictSearch}
              disabled={!selectedDistrict || loading}
              className="w-full mt-4 bg-slate-900 hover:bg-black disabled:bg-slate-300 text-white rounded-xl py-3.5 font-bold flex items-center justify-center gap-2"
            >
              <HiSearch size={18} />
              {t.searchBtn}
            </button>
          </div>

          {/* STATUS */}
          {locationMode && myPosition && (
            <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-3 flex gap-2">
              <HiLocationMarker className="text-blue-700 flex-shrink-0" />
              <p className="text-xs text-blue-900">
                {t.locationFound}
                <br />
                <span className="opacity-70">
                  {myPosition.lat.toFixed(5)}, {myPosition.lon.toFixed(5)}
                </span>
              </p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl p-8 mt-5 text-center shadow-sm">
              <div className="w-12 h-12 border-4 border-emerald-100 border-t-emerald-700 rounded-full animate-spin mx-auto mb-4" />
              <p className="font-bold">{t.loading}</p>
              <p className="text-xs text-slate-500 mt-2">{t.loadingHint}</p>
            </div>
          )}

          {!loading && error && (
            <div className="bg-white rounded-2xl p-5 mt-5 border border-red-100">
              <HiExclamation size={32} className="text-red-500 mx-auto mb-2" />
              <p className="text-sm text-center font-semibold text-slate-700">{error}</p>

              <button
                onClick={() => {
                  if (locationMode && myPosition) {
                    runSearch(() => searchNearby(myPosition.lat, myPosition.lon));
                  } else if (selectedDistrict) {
                    runSearch(() => searchDistrict(selectedDistrict));
                  }
                }}
                className="mt-4 w-full bg-emerald-700 text-white rounded-xl py-3 font-bold flex justify-center items-center gap-2"
              >
                <HiRefresh /> {t.retry}
              </button>
            </div>
          )}

          {!loading && !error && searched && (
            <section className="mt-5">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="font-bold text-lg">
                    {filtered.length} {t.results}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {locationMode ? t.location : selectedDistrict?.[lang]}
                  </p>
                </div>

                <div className="flex bg-white rounded-lg border p-1">
                  <button
                    onClick={() => setView("list")}
                    className={`p-2 rounded-md ${view === "list" ? "bg-emerald-100 text-emerald-800" : "text-slate-500"}`}
                  >
                    <HiOutlineClipboardList size={19} />
                  </button>
                  <button
                    onClick={() => setView("map")}
                    className={`p-2 rounded-md ${view === "map" ? "bg-emerald-100 text-emerald-800" : "text-slate-500"}`}
                  >
                    <HiMap size={19} />
                  </button>
                </div>
              </div>

              {/* OWNERSHIP FILTER */}
              <div className="bg-white rounded-xl p-3 mb-3 border border-slate-100">
                <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-600">
                  <HiFilter /> {t.ownership}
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
                      onClick={() => setOwnership(option.id)}
                      className={`text-xs px-3 py-2 rounded-full border ${
                        ownership === option.id
                          ? "bg-emerald-700 text-white border-emerald-700"
                          : "bg-slate-50 text-slate-600 border-slate-200"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="bg-white rounded-2xl p-7 text-center">
                  <HiOfficeBuilding size={38} className="mx-auto text-slate-300 mb-3" />
                  <h3 className="font-bold">{t.noResults}</h3>
                  <p className="text-sm text-slate-500 mt-2">{t.noResultsHint}</p>
                </div>
              ) : view === "map" ? (
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                  <iframe
                    title="OpenStreetMap"
                    src={
                      locationMode && myPosition
                        ? `https://www.openstreetmap.org/export/embed.html?bbox=${myPosition.lon - 0.10}%2C${myPosition.lat - 0.10}%2C${myPosition.lon + 0.10}%2C${myPosition.lat + 0.10}&layer=mapnik&marker=${myPosition.lat}%2C${myPosition.lon}`
                        : `https://www.openstreetmap.org/export/embed.html?bbox=${selectedDistrict.lon - 0.12}%2C${selectedDistrict.lat - 0.12}%2C${selectedDistrict.lon + 0.12}%2C${selectedDistrict.lat + 0.12}&layer=mapnik`
                    }
                    className="w-full h-72 border-0"
                    loading="lazy"
                  />
                  <p className="text-xs text-slate-500 p-3">
                    {lang === "en"
                      ? "This map shows the searched area. Use Directions on a facility card for its exact location."
                      : "ಈ ನಕ್ಷೆ ಹುಡುಕಿದ ಪ್ರದೇಶವನ್ನು ತೋರಿಸುತ್ತದೆ. ನಿಖರ ಸ್ಥಳಕ್ಕಾಗಿ ಕೇಂದ್ರದ Directions ಬಳಸಿ."}
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {visible.map(item => (
                    <article
                      key={item.id}
                      className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100"
                    >
                      <div className="flex gap-3">
                        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center flex-shrink-0 text-xl">
                          {item.type === "pharmacy" ? "💊" :
                            item.type === "diagnostic" ? "🧪" :
                            item.type === "doctor" ? "🩺" : "🏥"}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold leading-snug">
                            {item.name || t.unnamed}
                          </h3>
                          <p className="text-xs text-slate-500 mt-1">
                            {categoryName(item.type)}
                          </p>
                          <span className={`inline-block mt-2 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                            item.ownership === "government"
                              ? "bg-green-100 text-green-800"
                              : item.ownership === "private"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-600"
                          }`}>
                            {ownershipName(item.ownership)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 space-y-2">
                        <div className="flex items-start gap-2 text-xs text-slate-600">
                          <HiLocationMarker className="text-emerald-700 flex-shrink-0 mt-0.5" />
                          <span>{item.address || t.addressMissing}</span>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-slate-600">
                          <HiPhone className="text-emerald-700 flex-shrink-0" />
                          {item.phone ? (
                            <a href={`tel:${item.phone}`} className="text-emerald-700 font-semibold">
                              {item.phone}
                            </a>
                          ) : t.phoneMissing}
                        </div>

                        {item.hours && (
                          <div className="flex items-start gap-2 text-xs text-slate-600">
                            <HiClock className="text-emerald-700 flex-shrink-0 mt-0.5" />
                            <span>{item.hours}</span>
                          </div>
                        )}

                        {item.website && (
                          <div className="flex items-center gap-2 text-xs">
                            <HiGlobeAlt className="text-emerald-700 flex-shrink-0" />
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
                          onClick={() => directions(item)}
                          className="bg-emerald-700 text-white rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                        >
                          <HiLocationMarker size={16} />
                          {t.directions}
                        </button>
                        <button
                          onClick={() => osmDetails(item)}
                          className="bg-slate-100 text-slate-700 rounded-xl py-2.5 text-xs font-bold flex items-center justify-center gap-1.5"
                        >
                          <HiExternalLink size={16} />
                          {t.details}
                        </button>
                      </div>
                    </article>
                  ))}

                  {filtered.length > 30 && (
                    <button
                      onClick={() => setShowAll(!showAll)}
                      className="w-full bg-white border border-emerald-200 text-emerald-800 rounded-xl py-3 font-bold text-sm"
                    >
                      {showAll ? t.showLess : t.showMore}
                    </button>
                  )}
                </div>
              )}

              <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3 flex gap-2">
                <HiInformationCircle className="text-amber-700 flex-shrink-0" size={18} />
                <p className="text-[11px] text-amber-900 leading-relaxed">{t.dataNote}</p>
              </div>
              <p className="text-[10px] text-slate-400 text-center mt-2">{t.ownershipNote}</p>
            </section>
          )}

          {!loading && !error && !searched && (
            <div className="bg-white rounded-2xl p-7 mt-5 text-center shadow-sm">
              <div className="text-5xl mb-3">🏥</div>
              <h3 className="font-bold">
                {lang === "en" ? "Find healthcare near you" : "ನಿಮ್ಮ ಹತ್ತಿರದ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಹುಡುಕಿ"}
              </h3>
              <p className="text-sm text-slate-500 mt-2">
                {lang === "en"
                  ? "Use your location or select one of Karnataka's 31 districts."
                  : "ನಿಮ್ಮ ಸ್ಥಳ ಬಳಸಿ ಅಥವಾ ಕರ್ನಾಟಕದ 31 ಜಿಲ್ಲೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆಯ್ಕೆಮಾಡಿ."}
              </p>
            </div>
          )}
        </main>
      )}

      {/* BMI */}
      {tab === "bmi" && (
        <main className="px-4 mt-5">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <HiScale size={30} />
            </div>

            <h2 className="text-xl font-bold">{t.bmi}</h2>

            <label className="block text-sm font-bold mt-5 mb-2">{t.height}</label>
            <input
              type="number"
              inputMode="decimal"
              value={height}
              onChange={e => setHeight(e.target.value)}
              placeholder="170"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 outline-none focus:border-emerald-600"
            />

            <label className="block text-sm font-bold mt-4 mb-2">{t.weight}</label>
            <input
              type="number"
              inputMode="decimal"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              placeholder="65"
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
                    {lang === "en" ? "Enter valid height and weight." : "ಸರಿಯಾದ ಎತ್ತರ ಮತ್ತು ತೂಕ ನಮೂದಿಸಿ."}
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
        </main>
      )}

      {/* FIRST AID */}
      {tab === "firstaid" && (
        <main className="px-4 mt-5">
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
              <article key={item.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <h3 className="font-bold">{t[item.id]}</h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {t[`${item.id}Text`]}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-4 bg-amber-50 border border-amber-100 rounded-xl p-3">
            <p className="text-xs text-amber-900 leading-relaxed">
              <HiInformationCircle className="inline mr-1" />
              {t.disclaimer}
            </p>
          </div>
        </main>
      )}

      {/* FOOTER */}
      <footer className="px-4 mt-8 text-center">
        <div className="flex items-center justify-center gap-1 text-emerald-700 font-bold text-sm">
          <HiHeart /> NAMMA KARNATAKA
        </div>
        <p className="text-[10px] text-slate-400 mt-1">
          {lang === "en"
            ? "Healthcare information for the people of Karnataka"
            : "ಕರ್ನಾಟಕದ ಜನರಿಗಾಗಿ ಆರೋಗ್ಯ ಮಾಹಿತಿ"}
        </p>
        <p className="text-[10px] text-slate-400 mt-1">
          © OpenStreetMap contributors
        </p>
      </footer>
    </div>
  );
}
