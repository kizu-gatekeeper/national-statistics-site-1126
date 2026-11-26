// Indonesia in Numbers — dataset. Figures are the widely published headline
// values from Indonesia's official statistics releases (population census and
// intercensal estimates, national accounts, labour force and social surveys),
// rounded for display. See the Methodology & Sources view for notes per series.

export const COUNTRY = {
  name: "Indonesia",
  capital: "Jakarta",
  provinces: 38,
  islands: "17,000+",
  languages: "700+ living languages",
  currency: "Rupiah (IDR)",
  areaKm2: 1904569,
};

export const HEADLINES = [
  { id: "pop", label: "Population (mid-2024)", value: "281.6 million", delta: "+0.82% in a year", note: "Fourth most populous country in the world." },
  { id: "gdp", label: "GDP (2024, current prices)", value: "US$1.40 trillion", delta: "+5.03% real growth", note: "Largest economy in Southeast Asia." },
  { id: "gdppc", label: "GDP per capita (2024)", value: "US$4,981", delta: "≈ Rp 78.6 million", note: "Upper-middle-income economy." },
  { id: "unemp", label: "Open unemployment (Aug 2024)", value: "4.91%", delta: "−0.34 pts in a year", note: "7.47 million people unemployed." },
  { id: "poverty", label: "Poverty rate (Mar 2024)", value: "9.03%", delta: "−0.33 pts in a year", note: "25.22 million people below the poverty line." },
  { id: "inflation", label: "Inflation (2024, y-on-y Dec)", value: "1.57%", delta: "Inside the 2.5±1% target band", note: "Food and transport drive most monthly moves." },
  { id: "hdi", label: "Human Development Index", value: "0.728", delta: "High human development", note: "Life expectancy 71.9 years at birth." },
  { id: "literacy", label: "Adult literacy (15+)", value: "96.7%", delta: "Youth literacy 99.8%", note: "Average schooling 9.2 years." },
];

// Population by census / estimate year, millions.
export const POPULATION_SERIES = [
  { year: 1971, value: 119.2 }, { year: 1980, value: 147.5 },
  { year: 1990, value: 179.4 }, { year: 2000, value: 206.3 },
  { year: 2010, value: 237.6 }, { year: 2015, value: 255.2 },
  { year: 2020, value: 270.2 }, { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 }, { year: 2024, value: 281.6 },
];

// Age structure, 2024 estimate, share of population %.
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.5 },
  { group: "15–24 years", share: 16.1 },
  { group: "25–54 years", share: 41.8 },
  { group: "55–64 years", share: 8.9 },
  { group: "65+ years", share: 8.7 },
];

// Real GDP growth, % year on year.
export const GDP_GROWTH = [
  { year: 2015, value: 4.88 }, { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 }, { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 }, { year: 2020, value: -2.07 },
  { year: 2021, value: 3.70 }, { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 }, { year: 2024, value: 5.03 },
];

// GDP by sector, share of 2024 GDP %.
export const GDP_SECTORS = [
  { sector: "Manufacturing", share: 18.98 },
  { sector: "Wholesale & retail trade", share: 13.11 },
  { sector: "Agriculture, forestry & fishing", share: 12.61 },
  { sector: "Construction", share: 10.43 },
  { sector: "Mining & quarrying", share: 9.15 },
  { sector: "Public admin & defence", share: 6.65 },
  { sector: "Transport & storage", share: 6.53 },
  { sector: "Information & communication", share: 4.36 },
  { sector: "Finance & insurance", share: 4.12 },
  { sector: "Other sectors", share: 14.06 },
];

// Annual inflation, % (December y-on-y).
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 }, { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 }, { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 }, { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 }, { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 }, { year: 2024, value: 1.57 },
];

// Exports by destination, 2024, US$ billion (top partners).
export const EXPORT_PARTNERS = [
  { partner: "China", value: 62.4 }, { partner: "United States", value: 26.3 },
  { partner: "India", value: 20.4 }, { partner: "Japan", value: 20.0 },
  { partner: "Singapore", value: 14.9 }, { partner: "Malaysia", value: 13.2 },
  { partner: "South Korea", value: 11.5 }, { partner: "Philippines", value: 10.4 },
];

// Most populous provinces, 2024 estimate, millions.
export const PROVINCES = [
  { name: "West Java", island: "Java", pop: 50.3, density: 1422, capital: "Bandung" },
  { name: "East Java", island: "Java", pop: 42.1, density: 880, capital: "Surabaya" },
  { name: "Central Java", island: "Java", pop: 38.3, density: 1113, capital: "Semarang" },
  { name: "North Sumatra", island: "Sumatra", pop: 15.6, density: 214, capital: "Medan" },
  { name: "Banten", island: "Java", pop: 12.4, density: 1287, capital: "Serang" },
  { name: "South Sulawesi", island: "Sulawesi", pop: 9.5, density: 203, capital: "Makassar" },
  { name: "Jakarta (DKI)", island: "Java", pop: 10.7, density: 16158, capital: "Jakarta" },
  { name: "Lampung", island: "Sumatra", pop: 9.4, density: 272, capital: "Bandar Lampung" },
  { name: "South Sumatra", island: "Sumatra", pop: 8.9, density: 102, capital: "Palembang" },
  { name: "West Sumatra", island: "Sumatra", pop: 5.9, density: 140, capital: "Padang" },
  { name: "Riau", island: "Sumatra", pop: 6.8, density: 78, capital: "Pekanbaru" },
  { name: "East Kalimantan", island: "Kalimantan", pop: 4.0, density: 32, capital: "Samarinda" },
  { name: "Bali", island: "Bali", pop: 4.3, density: 747, capital: "Denpasar" },
  { name: "West Nusa Tenggara", island: "Nusa Tenggara", pop: 5.6, density: 278, capital: "Mataram" },
  { name: "Papua", island: "Papua", pop: 4.3, density: 14, capital: "Jayapura" },
];

// Island shares of population, %.
export const ISLAND_SHARES = [
  { island: "Java", share: 55.9 }, { island: "Sumatra", share: 21.8 },
  { island: "Sulawesi", share: 7.4 }, { island: "Kalimantan", share: 6.2 },
  { island: "Bali & Nusa Tenggara", share: 5.5 }, { island: "Maluku & Papua", share: 3.2 },
];

// Social indicators.
export const SOCIAL = [
  { label: "Life expectancy at birth", value: "71.9 years", detail: "Women 73.8 · men 69.9" },
  { label: "Infant mortality", value: "16.9 per 1,000", detail: "Down from 26 per 1,000 in 2010" },
  { label: "Mean years of schooling", value: "9.2 years", detail: "Expected years of schooling: 13.4" },
  { label: "Internet users", value: "79.5% of population", detail: "≈ 221 million users in early 2024" },
  { label: "Mobile connections", value: "353 million", detail: "125% of the population — many carry two SIMs" },
  { label: "Access to clean water", value: "92.6% of households", detail: "Safely managed drinking water: ~12%" },
  { label: "Electrification ratio", value: "99.8%", detail: "Near-universal household electricity access" },
  { label: "Stunting (under-5)", value: "21.5%", detail: "Down from 24.4% in 2021 — a national priority" },
];

// Labour market snapshot, August 2024.
export const LABOUR = [
  { label: "Labour force", value: "152.11 million" },
  { label: "Employed", value: "144.64 million" },
  { label: "Unemployed", value: "7.47 million" },
  { label: "Unemployment rate", value: "4.91%" },
  { label: "Informal share of jobs", value: "57.95%" },
  { label: "Workers in agriculture", value: "27.5%" },
  { label: "Workers in services", value: "49.2%" },
  { label: "Workers in industry", value: "23.3%" },
];

export const SOURCES = [
  { series: "Population, poverty, labour, social", source: "Badan Pusat Statistik (BPS — Statistics Indonesia): 2020 Population Census, mid-year estimates, Sakernas labour force survey (Aug 2024), Susenas social survey (Mar 2024)." },
  { series: "GDP, growth, sector shares", source: "BPS national accounts, 2024 release (2010 constant prices for growth; current prices for levels and shares)." },
  { series: "Inflation", source: "BPS consumer price index, December year-on-year releases." },
  { series: "Exports by partner", source: "BPS foreign trade statistics, 2024, FOB values." },
  { series: "HDI & life expectancy", source: "BPS Human Development Index release and UNDP Human Development Report." },
  { series: "Internet & mobile", source: "APJII Indonesia Internet Profile 2024 and operator reporting compiled by DataReportal." },
];
