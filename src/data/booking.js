// Port of booking-links.js — affiliate booking widget data + URL builders.
export const AFFILIATE = { booking: "2243524" };

const FLIGHT_CODES = {
  "London": "lon", "Paris": "par", "Tokyo": "tyo", "Dubai": "dxb", "New York": "nyc",
  "Barcelona": "bcn", "Rome": "rom", "Madrid": "mad", "Amsterdam": "ams",
  "Singapore": "sin", "Istanbul": "ist", "Lisbon": "lis", "Bangkok": "bkk",
  "Las Vegas": "las", "Melbourne": "mel", "Edinburgh": "edi", "Cape Town": "cpt",
  "Mexico City": "mex", "Seoul": "sel", "Sydney": "syd", "Shanghai": "sha",
  "Hong Kong": "hkg", "Beijing": "bjs", "Buenos Aires": "bue", "Abu Dhabi": "auh",
  "Doha": "doh", "Riyadh": "ruh", "Tamarindo": "lir", "La Fortuna": "sjo",
  "Manuel Antonio": "sjo", "Santa Teresa": "sjo", "Nosara": "nob",
  "Rio de Janeiro": "rio", "Medellín": "mde", "Lima": "lim", "Bogotá": "bog",
  "Cartagena": "ctg", "La Paz": "lpb", "Cusco": "cuz", "Sucre": "sre",
  "Arequipa": "aqp", "Bariloche": "brc", "Cajamarca": "cja", "Córdoba": "cor",
  "Cuenca": "cue", "Valparaíso": "scl", "Shenzhen": "szx", "Chongqing": "ckg",
  "Changsha": "csx", "Manila": "mnl", "Kuala Lumpur": "kul", "Hanoi": "han",
  "Oslo": "osl", "Warsaw": "waw", "Auckland": "akl", "Nairobi": "nbo",
  "Lagos": "los", "Accra": "acc", "Munich": "muc", "Stockholm": "arn",
  "Copenhagen": "cph", "Helsinki": "hel", "Tallinn": "tll", "Riga": "rix",
  "Vilnius": "vno", "Budapest": "bud", "Bucharest": "otp", "Belgrade": "beg",
  "Sofia": "sof", "Sarajevo": "sjj", "Skopje": "skp", "Tirana": "tia",
  "Osaka": "kix", "Jakarta": "cgk", "Phnom Penh": "pnh", "Zhengzhou": "cgo",
  "Ulaanbaatar": "uln", "Santiago": "scl", "Brisbane": "bne", "Perth": "per",
  "Adelaide": "adl", "Queenstown": "zqn", "Cairo": "cai", "Marrakesh": "rak",
  "Dakar": "dkr", "Addis Ababa": "add", "Luanda": "lad", "Maputo": "mpm",
  "Windhoek": "wdh", "Gaborone": "gbe", "Lusaka": "lun", "Harare": "hre"
};

function q(params) {
  return Object.keys(params)
    .filter((k) => params[k] !== "" && params[k] != null)
    .map((k) => `${k}=${params[k]}`)
    .join("&");
}
const us = (d) => { const p = d.split("-"); return `${p[1]}%2F${p[2]}%2F${p[0]}`; };

export const GROUPS = [
  {
    title: "Hotels",
    sites: [
      { name: "Booking.com", icon: "🏨", url: (t) => `https://www.booking.com/searchresults.html?${q({ ss: t.c, checkin: t.has ? t.inD : "", checkout: t.has ? t.outD : "", group_adults: t.adults, aid: AFFILIATE.booking })}` },
      { name: "Expedia", icon: "🧳", url: (t) => `https://www.expedia.com/Hotel-Search?${q({ destination: t.c, startDate: t.has ? t.inD : "", endDate: t.has ? t.outD : "", adults: t.adults })}` },
      { name: "Hotels.com", icon: "🛎️", url: (t) => `https://www.hotels.com/Hotel-Search?${q({ destination: t.c, startDate: t.has ? t.inD : "", endDate: t.has ? t.outD : "", adults: t.adults })}` },
      { name: "Agoda", icon: "🌏", url: (t) => `https://www.agoda.com/search?${q({ textToSearch: t.c, checkIn: t.has ? t.inD : "", checkOut: t.has ? t.outD : "", adults: t.adults, rooms: 1 })}` },
      { name: "Kayak", icon: "🔎", url: (t) => `https://www.kayak.com/hotels/${t.c}${t.has ? `/${t.inD}/${t.outD}/${t.adults}adults` : ""}` },
      { name: "Tripadvisor", icon: "⭐", url: (t) => `https://www.tripadvisor.com/Search?q=${t.c}` },
    ],
  },
  {
    title: "Hotel Brands",
    sites: [
      { name: "Marriott", icon: "🏛️", url: (t) => `https://www.marriott.com/search/findHotels.mi?${q({ "destinationAddress.destination": t.c, fromDate: t.has ? us(t.inD) : "", toDate: t.has ? us(t.outD) : "", numberOfAdults: t.adults })}` },
      { name: "Hilton", icon: "🏢", url: (t) => `https://www.hilton.com/en/search/?${q({ query: t.c, arrivalDate: t.has ? t.inD : "", departureDate: t.has ? t.outD : "", numAdults: t.adults })}` },
      { name: "Hampton", icon: "🛏️", url: (t) => `https://www.hilton.com/en/search/?${q({ query: t.c, arrivalDate: t.has ? t.inD : "", departureDate: t.has ? t.outD : "", numAdults: t.adults, brandCodes: "HP" })}` },
      { name: "IHG / Holiday Inn", icon: "🏨", url: (t) => `https://www.ihg.com/hotels/us/en/find-hotels/hotel/list?${q({ qDest: t.c, qAdlt: t.adults, qRms: 1 })}` },
      { name: "Hyatt", icon: "🌇", url: (t) => `https://www.hyatt.com/search/hotels/en-US/${t.c}?${q({ checkinDate: t.has ? t.inD : "", checkoutDate: t.has ? t.outD : "", rooms: 1, adults: t.adults })}` },
    ],
  },
  {
    title: "Homes",
    sites: [
      { name: "Airbnb", icon: "🏠", url: (t) => `https://www.airbnb.com/s/${t.c}/homes?${q({ checkin: t.has ? t.inD : "", checkout: t.has ? t.outD : "", adults: t.adults })}` },
      { name: "Vrbo", icon: "🏡", url: (t) => `https://www.vrbo.com/search?${q({ destination: t.c, startDate: t.has ? t.inD : "", endDate: t.has ? t.outD : "", adults: t.adults })}` },
    ],
  },
  {
    title: "Flights",
    sites: [
      {
        name: "Skyscanner", icon: "✈️",
        url: (t) => {
          const code = FLIGHT_CODES[t.city];
          return code
            ? `https://www.skyscanner.net/transport/flights/to/${code}/cheap-flights-to-${t.city.toLowerCase().replace(/ /g, "-")}.html`
            : "https://www.skyscanner.net/";
        },
      },
      { name: "Google Flights", icon: "🛫", url: (t) => `https://www.google.com/travel/flights?q=${encodeURIComponent("Flights to " + t.city + (t.has ? ` on ${t.inD} through ${t.outD}` : ""))}` },
      { name: "Kayak Flights", icon: "🧭", url: () => "https://www.kayak.com/flights" },
    ],
  },
  {
    title: "Tours",
    sites: [
      { name: "Viator", icon: "🎭", url: (t) => `https://www.viator.com/searchResults/all?text=${t.c}` },
      { name: "GetYourGuide", icon: "🗺️", url: (t) => `https://www.getyourguide.com/s/?${q({ q: t.c, date_from: t.has ? t.inD : "", date_to: t.has ? t.outD : "" })}` },
      { name: "Klook", icon: "🎟️", url: (t) => `https://www.klook.com/search/result/?query=${t.c}` },
      { name: "Tiqets", icon: "🖼️", url: (t) => `https://www.tiqets.com/en/search?q=${t.c}` },
    ],
  },
  {
    title: "Travel Extras",
    sites: [
      { name: "SafetyWing", icon: "🛡️", url: () => "https://safetywing.com/nomad-insurance/" },
      { name: "Airalo", icon: "📱", url: () => "https://www.airalo.com/" },
      { name: "DiscoverCars", icon: "🚗", url: (t) => `https://www.discovercars.com/search?q=${t.c}` },
    ],
  },
];

const TP_PROGRAM = {
  Viator: "viator", GetYourGuide: "getyourguide", Skyscanner: "skyscanner",
  "Kayak Flights": "kayak", SafetyWing: "safetywing", Airalo: "airalo",
  DiscoverCars: "discovercars",
};

// FC_AFF-compatible TravelPayouts wrapper (inert while unconfigured).
export function tpWrap(siteName, url) {
  const FC_AFF = typeof window !== "undefined" ? window.FC_AFF : null;
  const pid = FC_AFF?.tp_programs?.[TP_PROGRAM[siteName]];
  if (FC_AFF?.tp_marker && pid) {
    return `https://tp.media/r?marker=${encodeURIComponent(FC_AFF.tp_marker)}&p=${encodeURIComponent(pid)}&u=${encodeURIComponent(btoa(unescape(encodeURIComponent(url))))}`;
  }
  return url;
}

export const PACK_ITEMS = [
  { name: "🧳 Packing cubes", k: "packing+cubes+travel" },
  { name: "🔌 Universal adapter", k: "universal+travel+adapter" },
  { name: "🎧 Noise-canceling earbuds", k: "noise+canceling+earbuds+travel" },
  { name: "🔋 Power bank", k: "portable+charger+power+bank" },
  { name: "💧 Filtered water bottle", k: "travel+water+bottle+filter" },
];
