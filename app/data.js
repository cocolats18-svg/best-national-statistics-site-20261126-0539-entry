// Nusantara Statistics — the figures behind the site.
// Every number below was checked against a published source before it was
// written here. Each indicator carries its source and year so a reader can
// trace it. Figures are for Indonesia unless a row says otherwise.

export const SITE = {
  name: "Nusantara Statistics",
  tagline: "Indonesia in numbers",
  country: "Indonesia",
  updated: "26 November 2026",
  note: "An independent, original statistics site. It is not affiliated with any government body. Figures come from the sources named on each page.",
};

export const HEADLINE = [
  { label: "Population", value: "281.6 million", sub: "BPS estimate, 2024", href: "#/population" },
  { label: "GDP", value: "Rp 22,139 trillion", sub: "BPS, 2024 · US$1.40 trillion", href: "#/economy" },
  { label: "GDP growth", value: "5.03%", sub: "BPS, 2024 (year on year)", href: "#/economy" },
  { label: "Poverty rate", value: "8.57%", sub: "BPS, September 2024", href: "#/population" },
  { label: "Unemployment", value: "4.91%", sub: "BPS Sakernas, August 2024", href: "#/economy" },
  { label: "Life expectancy", value: "74.2 years", sub: "BPS, 2024", href: "#/health" },
];

// Population, millions. IMF World Economic Outlook series, consistent with the
// BPS 2020 census (270.20 million) and the BPS 2024 estimate (281.60 million).
export const POPULATION_TREND = [
  { year: 2015, pop: 255.2 },
  { year: 2018, pop: 264.2 },
  { year: 2019, pop: 266.9 },
  { year: 2020, pop: 270.2 },
  { year: 2021, pop: 272.7 },
  { year: 2022, pop: 275.7 },
  { year: 2023, pop: 278.7 },
  { year: 2024, pop: 281.6 },
];

// Age structure, 2024 (World Bank, World Development Indicators).
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.6 },
  { group: "15–64 years", share: 68.1 },
  { group: "65+ years", share: 7.3 },
];

// GDP at current prices, trillion rupiah, and real growth, % (BPS).
export const GDP_SERIES = [
  { year: 2020, gdp: 15443, growth: -2.07 },
  { year: 2021, gdp: 16977, growth: 3.69 },
  { year: 2022, gdp: 19589, growth: 5.31 },
  { year: 2023, gdp: 20892, growth: 5.05 },
  { year: 2024, gdp: 22139, growth: 5.03 },
];

// Shares of GDP by sector, 2024 (World Bank / national accounts).
export const SECTOR_SHARES = [
  { sector: "Services", share: 43.8 },
  { sector: "Industry", share: 39.3 },
  { sector: "Agriculture, forestry & fishing", share: 12.6 },
  { sector: "Net taxes on products", share: 4.3 },
];

// Employment by sector, % of workers (World Bank, latest available).
export const EMPLOYMENT_SECTORS = [
  { sector: "Services", share: 50.2 },
  { sector: "Agriculture", share: 27.3 },
  { sector: "Industry", share: 22.5 },
];

// Consumer-price inflation, % year on year (BPS).
export const INFLATION_SERIES = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate, % of labour force, August each year (BPS Sakernas).
export const UNEMPLOYMENT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

// Poverty rate, % of population (BPS).
export const POVERTY_SERIES = [
  { period: "Mar 2023", value: 9.36 },
  { period: "Mar 2024", value: 9.03 },
  { period: "Sep 2024", value: 8.57 },
  { period: "Mar 2025", value: 8.47 },
];

// Provinces, population mid-2024 (BPS). Share is of the national 281.6 million.
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", island: "Java", pop: 50.35 },
  { name: "East Java", capital: "Surabaya", island: "Java", pop: 41.81 },
  { name: "Central Java", capital: "Semarang", island: "Java", pop: 37.89 },
  { name: "North Sumatra", capital: "Medan", island: "Sumatra", pop: 15.59 },
  { name: "Banten", capital: "Serang", island: "Java", pop: 12.43 },
  { name: "Jakarta", capital: "Jakarta", island: "Java", pop: 10.68 },
  { name: "South Sulawesi", capital: "Makassar", island: "Sulawesi", pop: 9.46 },
  { name: "Lampung", capital: "Bandar Lampung", island: "Sumatra", pop: 9.42 },
  { name: "Riau", capital: "Pekanbaru", island: "Sumatra", pop: 6.73 },
  { name: "West Sumatra", capital: "Padang", island: "Sumatra", pop: 5.84 },
  { name: "Aceh", capital: "Banda Aceh", island: "Sumatra", pop: 5.55 },
  { name: "Yogyakarta", capital: "Yogyakarta", island: "Java", pop: 3.76 },
];

export const ISLAND_GROUPS = [
  { group: "Java", pop: 156.93, note: "Six provinces, 55.7% of the country" },
  { group: "Sumatra", pop: 61.52, note: "Ten provinces, 21.8% of the country" },
  { group: "Kalimantan, Sulawesi, Bali, Nusa Tenggara, Maluku & Papua", pop: 63.15, note: "The remaining 22 provinces, 22.4% of the country" },
];

export const SOURCES = [
  { short: "BPS", full: "BPS — Statistics Indonesia (Badan Pusat Statistik): population estimates and census, GDP, inflation, poverty, unemployment (Sakernas), life expectancy and schooling." },
  { short: "World Bank", full: "World Bank, World Development Indicators: population, age structure, sector shares, internet use, mobile subscriptions." },
  { short: "IMF", full: "International Monetary Fund, World Economic Outlook: population series and GDP in purchasing-power parity." },
  { short: "Ministry of Health", full: "Ministry of Health, Indonesian Nutrition Status Survey (SSGI) 2023: stunting prevalence." },
  { short: "Ember", full: "Ember Electricity Data Explorer 2024: renewable share of electricity." },
  { short: "Global Carbon Budget", full: "Global Carbon Budget 2024: CO2 emissions per person." },
  { short: "Ministry of Energy", full: "Ministry of Energy and Mineral Resources, 2024: coal production." },
];
