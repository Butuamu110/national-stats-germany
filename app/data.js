/* Germany in Numbers — all figures in one place.
   Every number below is a real, published figure. Each entry carries its
   source institution and reference year. See data.html for the full
   source list and methodology notes. Units are stated per dataset. */

window.GERMANY_DATA = {
  meta: {
    country: "Germany",
    countryDe: "Deutschland",
    updated: "26 November 2026",
    headlineYear: 2024,
    note: "Figures are the latest published vintage available on 26 November 2026. Where Destatis later revised a series, the revised value is used and the revision is noted on the Data & Sources page."
  },

  /* Headline indicators, reference year 2024 unless stated. */
  kpi: [
    { id: "population", label: "Population", value: "83.6m", detail: "31 December 2024", source: "Destatis", year: 2024 },
    { id: "gdp", label: "Gross domestic product", value: "€4,387bn", detail: "Nominal, 2024 · real growth 0.0%", source: "Destatis (revised series)", year: 2024 },
    { id: "gdpPerCapita", label: "GDP per capita", value: "€52,528", detail: "Nominal, 2024", source: "Destatis", year: 2024 },
    { id: "exports", label: "Exports of goods", value: "€1,560bn", detail: "2024 · −1.0% on 2023", source: "Destatis", year: 2024 },
    { id: "renewables", label: "Renewables share of electricity", value: "54.4%", detail: "Of gross electricity consumption, 2024", source: "AGEE-Stat / BMWK", year: 2024 },
    { id: "unemployment", label: "Registered unemployment", value: "6.0%", detail: "2.79 million people, 2024 average", source: "Federal Employment Agency", year: 2024 },
    { id: "medianAge", label: "Median age", value: "46.3 yrs", detail: "2024 · 23.2% aged 65+", source: "UN World Population Prospects 2024", year: 2024 },
    { id: "manufacturing", label: "Manufacturing share of GVA", value: "19.7%", detail: "Of gross value added, 2024", source: "Destatis", year: 2024 }
  ],

  /* Population trend, millions. Destatis via Federal Health Reporting
     (gbe-bund.de), population update on the 2022 census basis. */
  populationTrend: {
    title: "Population of Germany",
    unit: "million people",
    source: "Destatis (Federal Health Reporting, gbe-bund.de), 2022 census basis",
    years: [2016, 2021, 2022, 2023, 2024, 2025],
    values: [82.17, 83.16, 83.24, 83.12, 83.46, 83.58]
  },

  /* Age structure 2024, percent of population. UN World Population
     Prospects 2024 (via populationpyramid.net); 15–64 is the residual. */
  ageStructure: {
    title: "Who lives in Germany — age structure, 2024",
    source: "UN World Population Prospects 2024",
    groups: [
      { label: "Aged 0–14", value: 13.9 },
      { label: "Aged 15–64", value: 62.9, note: "residual" },
      { label: "Aged 65+", value: 23.2 }
    ],
    medianAge: 46.3,
    lifeExpectancyWomen: 83.2,
    lifeExpectancyMen: 78.5,
    lifeSource: "Destatis Statistical Country Profile, 2024"
  },

  /* GDP: nominal, billion euro; real growth, percent on previous year.
     Destatis national accounts, revised series (via FocusEconomics /
     Macrobond); 2025 from the Destatis indicators table, Sept 2026. */
  gdpTrend: {
    title: "Gross domestic product",
    unit: "billion euro (nominal)",
    source: "Destatis national accounts, revised series",
    years: [2021, 2022, 2023, 2024, 2025],
    nominal: [3713, 4011, 4255, 4387, 4530],
    realGrowth: [4.0, 1.9, -1.0, 0.0, 0.2]
  },

  /* Sector shares of GDP, 2024, percent. World Bank WDI. The remainder
     is net taxes on products (about 9.5%). */
  sectors: {
    title: "What Germany produces — shares of GDP, 2024",
    source: "World Bank, World Development Indicators 2024",
    rows: [
      { label: "Services", value: 64.0 },
      { label: "Industry (incl. construction)", value: 25.6 },
      { label: "Agriculture, forestry & fishing", value: 0.9 }
    ],
    note: "Shares do not sum to 100%: the remainder is net taxes on products."
  },

  /* Foreign trade in goods, billion euro, 2024.
     Destatis press release 048/2025 (calendar and seasonally adjusted). */
  trade: {
    title: "Foreign trade in goods, 2024",
    unit: "billion euro",
    source: "Destatis, press release 048/2025",
    exports: 1559.7,
    exportsChange: -1.0,
    imports: 1318.5,
    importsChange: -2.8,
    surplus: 241.2,
    topProduct: { label: "Motor vehicles & parts (largest export group)", value: 262, change: -4.0 },
    partners: [
      { label: "United States — largest trading partner (exports + imports)", value: 252.8 },
      { label: "China — largest source of imports", value: 156.3 }
    ]
  },

  /* Labour market, 2024 annual averages. Destatis key figures /
     Federal Employment Agency. ILO unemployment rate is a different
     measure (3.2% in 2024) and is noted on the Data page. */
  labour: {
    title: "Labour market, 2024",
    source: "Federal Employment Agency / Destatis",
    employed: 45.8,
    employedUnit: "million people in employment",
    labourForce: 47.3,
    labourForceUnit: "million people in the labour force",
    registeredUnemployed: 2.787,
    registeredUnemployedUnit: "million registered unemployed (annual average)",
    registeredRate: 6.0,
    rateWomen: 5.7,
    rateMen: 6.2,
    vacancies: 694,
    vacanciesUnit: "thousand reported job vacancies (annual average)"
  },

  /* Net public electricity generation 2024, TWh.
     Fraunhofer ISE, press release 3 January 2025 (Energy-Charts data).
     Gas TWh is derived from the reported 9.5% share of the mix. */
  energyMix: {
    title: "Net public electricity generation by source, 2024",
    unit: "terawatt hours (TWh)",
    source: "Fraunhofer ISE, 3 January 2025",
    totalRenewablesTwh: 275.2,
    renewablesShareNetPublic: 62.7,
    gridLoadTwh: 462,
    netImportsTwh: 24.9,
    rows: [
      { label: "Wind", value: 136.4, share: 33, renewable: true },
      { label: "Lignite", value: 71.1, renewable: false },
      { label: "Solar (fed into the grid)", value: 59.8, share: 14, renewable: true, note: "total PV generation 72.2 TWh" },
      { label: "Biomass", value: 36.0, renewable: true },
      { label: "Natural gas", value: 39.3, share: 9.5, renewable: false, note: "≈9.5% of the mix" },
      { label: "Hard coal", value: 24.2, renewable: false },
      { label: "Hydropower", value: 21.7, renewable: true }
    ]
  },

  /* Renewables share of gross electricity consumption, %.
     AGEE-Stat / Federal Ministry for Economic Affairs; 2025 figure
     from the Federal Environment Agency (UBA), press release 42/2025. */
  renewablesTrend: {
    title: "Renewables share of gross electricity consumption",
    unit: "percent",
    source: "AGEE-Stat / BMWK; 2025: Federal Environment Agency (UBA)",
    target2030: 80,
    years: [2021, 2023, 2024, 2025],
    values: [41.7, 52.5, 54.4, 55.1]
  },

  /* The 16 Länder. Population 2024: Destatis regional structural data
     (BMFTR Table 1.10.2, annual averages) — exact where shown without
     "~"; the five "~" values are rounded to 0.1m (Bundesrat / Destatis,
     30 Nov 2024). GDP by Land 2024: VGR der Länder (shown for the
     three largest economies only). */
  laender: [
    { name: "North Rhine-Westphalia", de: "Nordrhein-Westfalen", capital: "Düsseldorf", pop: 18026.0, share: 21.6, gdp: 879.8, group: "West" },
    { name: "Bavaria", de: "Bayern", capital: "Munich", pop: 13212.7, share: 15.8, gdp: 796.2, group: "West" },
    { name: "Baden-Württemberg", de: "Baden-Württemberg", capital: "Stuttgart", pop: 11238.3, share: 13.5, gdp: 652.0, group: "West" },
    { name: "Lower Saxony", de: "Niedersachsen", capital: "Hanover", pop: 8006.3, share: 9.6, gdp: null, group: "West" },
    { name: "Hesse", de: "Hessen", capital: "Wiesbaden", pop: 6274.2, share: 7.5, gdp: null, group: "West" },
    { name: "Rhineland-Palatinate", de: "Rheinland-Pfalz", capital: "Mainz", pop: 4127.4, share: 4.9, gdp: null, group: "West" },
    { name: "Saxony", de: "Sachsen", capital: "Dresden", pop: 4000, approx: true, share: 4.8, gdp: null, group: "East" },
    { name: "Berlin", de: "Berlin", capital: "Berlin", pop: 3673.8, share: 4.4, gdp: null, group: "City-state" },
    { name: "Schleswig-Holstein", de: "Schleswig-Holstein", capital: "Kiel", pop: 3000, approx: true, share: 3.6, gdp: null, group: "West" },
    { name: "Brandenburg", de: "Brandenburg", capital: "Potsdam", pop: 2555.6, share: 3.1, gdp: null, group: "East" },
    { name: "Saxony-Anhalt", de: "Sachsen-Anhalt", capital: "Magdeburg", pop: 2100, approx: true, share: 2.5, gdp: null, group: "East" },
    { name: "Thuringia", de: "Thüringen", capital: "Erfurt", pop: 2100, approx: true, share: 2.5, gdp: null, group: "East" },
    { name: "Hamburg", de: "Hamburg", capital: "Hamburg", pop: 1857.1, share: 2.2, gdp: null, group: "City-state" },
    { name: "Mecklenburg-Vorpommern", de: "Mecklenburg-Vorpommern", capital: "Schwerin", pop: 1600, approx: true, share: 1.9, gdp: null, group: "East" },
    { name: "Saarland", de: "Saarland", capital: "Saarbrücken", pop: 1013.1, share: 1.2, gdp: null, group: "West" },
    { name: "Bremen", de: "Bremen", capital: "Bremen", pop: 703.8, share: 0.8, gdp: null, group: "City-state" }
  ],

  /* Energiewende milestones (official targets and events). */
  milestones: [
    { year: "2000", text: "Renewable Energy Sources Act (EEG) comes into force; renewables are about 6% of electricity." },
    { year: "2011", text: "After Fukushima, Germany decides to phase out nuclear power." },
    { year: "2023", text: "Last three nuclear plants shut down in April — 2024 is the first full year without nuclear electricity since 1962 (Fraunhofer ISE)." },
    { year: "2024", text: "Renewables reach 54.4% of gross electricity consumption and 62.7% of net public generation — both records." },
    { year: "2030", text: "Target: at least 80% of gross electricity consumption from renewables (AGEE-Stat / DNS indicator 7.2.b)." },
    { year: "2045", text: "Target: climate-neutral Germany (Federal Climate Change Act)." }
  ],

  /* Full source list for the Data & Sources page. */
  sources: [
    { institution: "Destatis — Federal Statistical Office", what: "Population 83.6m (31 Dec 2024); GDP €4,387bn and €52,528 per capita (revised series); manufacturing 19.7% of GVA; foreign trade €1,559.7bn exports / €1,318.5bn imports (PR 048/2025); labour-market key figures", year: 2024, url: "https://www.destatis.de/EN" },
    { institution: "Destatis via Federal Health Reporting (gbe-bund.de)", what: "Population trend 2016–2025 on the 2022 census basis", year: "2016–2025", url: "https://www.gbe-bund.de" },
    { institution: "Destatis via BMFTR Table 1.10.2 / VGR der Länder", what: "Population and GDP by Land, 2024", year: 2024, url: "https://www.datenportal.bmftr.bund.de" },
    { institution: "Bundesrat (Destatis data)", what: "Rounded Land populations, 30 Nov 2024", year: 2024, url: "https://www.bundesrat.de" },
    { institution: "AGEE-Stat / Federal Ministry for Economic Affairs (BMWK)", what: "Renewables share of gross electricity consumption 54.4% (2024); 80% target for 2030", year: 2024, url: "https://energiewende.bundeswirtschaftsministerium.de" },
    { institution: "Federal Environment Agency (UBA)", what: "Renewables share 55.1% in 2025; 52.5% in 2023", year: "2023–2025", url: "https://www.umweltbundesamt.de" },
    { institution: "Fraunhofer ISE (Energy-Charts)", what: "Net public electricity generation 2024 by source (TWh); renewables 62.7%; first year without nuclear since 1962", year: 2024, url: "https://www.ise.fraunhofer.de" },
    { institution: "Federal Employment Agency (Bundesagentur für Arbeit)", what: "Registered unemployment 2.79m, rate 6.0% (annual average); 694,000 vacancies", year: 2024, url: "https://statistik.arbeitsagentur.de" },
    { institution: "World Bank — World Development Indicators", what: "Sector shares of GDP 2024 (services 64.0%, industry 25.6%, agriculture 0.9%)", year: 2024, url: "https://data.worldbank.org" },
    { institution: "United Nations — World Population Prospects 2024", what: "Age structure 2024 (0–14: 13.9%, 65+: 23.2%) and median age 46.3", year: 2024, url: "https://population.un.org/wpp" },
    { institution: "FocusEconomics / Macrobond (Destatis data)", what: "GDP trend series 2021–2025 used for the economy chart", year: "2021–2025", url: "https://www.focus-economics.com" },
    { institution: "Eurostat", what: "Germany in Numbers country profile: 83.5m people, 18.5% of EU population; employment rate 81% (20–64)", year: 2024, url: "https://ec.europa.eu/eurostat" }
  ]
};
