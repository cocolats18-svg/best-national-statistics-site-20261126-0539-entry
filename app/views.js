// Page views for Nusantara Statistics. Each view returns HTML and, where it
// has a chart, a draw() that paints the canvases after the HTML is in place.
import {
  HEADLINE, POPULATION_TREND, AGE_GROUPS, GDP_SERIES, SECTOR_SHARES,
  EMPLOYMENT_SECTORS, INFLATION_SERIES, UNEMPLOYMENT_SERIES, POVERTY_SERIES,
  PROVINCES, ISLAND_GROUPS, SOURCES,
} from "./data.js";
import { drawLineChart, drawBarChart, drawHBarChart, donutSVG } from "./charts.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function kpiCards(cards) {
  return `<div class="kpis">${cards.map((c) => `
    <a class="kpi" href="${c.href || "#/"}">
      <span class="kpi-label">${esc(c.label)}</span>
      <span class="kpi-value">${esc(c.value)}</span>
      <span class="kpi-sub">${esc(c.sub)}</span>
    </a>`).join("")}</div>`;
}

function sourceLine(text) {
  return `<p class="source">Source: ${esc(text)}</p>`;
}

function chartCard(id, title, note, extra = "") {
  return `<section class="card chart-card">
    <div class="card-head"><h3>${esc(title)}</h3>${extra}</div>
    <canvas id="${id}" aria-label="${esc(title)}"></canvas>
    <p class="source">${esc(note)}</p>
  </section>`;
}

export const VIEWS = {
  home: {
    title: "Indonesia in numbers",
    render() {
      return `
      <section class="hero">
        <p class="eyebrow">Nusantara Statistics · Indonesia</p>
        <h1>Indonesia in numbers.</h1>
        <p class="lede">281.6 million people, 17,000 islands, 38 provinces — and one page for the figures that describe them. Every number here is checked against a published source, with the source and year printed beside it.</p>
        <div class="hero-links">
          <a class="btn" href="#/population">Explore the population</a>
          <a class="btn ghost" href="#/economy">See the economy</a>
        </div>
      </section>
      ${kpiCards(HEADLINE)}
      <div class="grid-2">
        ${chartCard("home-pop", "Population, 2015–2024", "IMF World Economic Outlook series; 2020 census 270.20m and 2024 estimate 281.60m are BPS figures.")}
        ${chartCard("home-gdp", "GDP at current prices, Rp trillion", "BPS, 2020–2024. Growth in 2024 was 5.03%.")}
      </div>
      <section class="card">
        <h2>At a glance — the numbers people look up first</h2>
        <table class="facts">
          <tbody>
            <tr><th>Population (2024)</th><td>281.6 million — the world's 4th largest</td><td>BPS</td></tr>
            <tr><th>GDP per person (2024)</th><td>Rp 78.6 million (US$4,960)</td><td>BPS</td></tr>
            <tr><th>Inflation (2024)</th><td>1.57% year on year</td><td>BPS</td></tr>
            <tr><th>Poverty (Sep 2024)</th><td>8.57% — 24.06 million people, the lowest on record</td><td>BPS</td></tr>
            <tr><th>Human Development Index (2024)</th><td>75.02, up from 74.39 in 2023</td><td>BPS</td></tr>
            <tr><th>Urban population (2024)</th><td>58.8% of Indonesians live in towns and cities</td><td>World Bank</td></tr>
            <tr><th>Internet users (2024)</th><td>72.8% of the population</td><td>World Bank</td></tr>
          </tbody>
        </table>
      </section>
      <section class="card">
        <h2>Where Indonesia lives</h2>
        <p>Java holds more than half the country on less than 7% of its land. Sumatra holds about a fifth. The other five island groups share the rest.</p>
        <ul class="islands">${ISLAND_GROUPS.map((g) => `<li><b>${esc(g.group)}</b> — ${g.pop.toFixed(2)} million people. ${esc(g.note)}</li>`).join("")}</ul>
        <p><a href="#/regions">See all 12 largest provinces →</a></p>
      </section>`;
    },
    draw() {
      drawLineChart(document.getElementById("home-pop"),
        POPULATION_TREND.map((p) => ({ x: p.year, y: p.pop })),
        { min: 240, max: 290, yFmt: (v) => v.toFixed(0) + "m", labelFmt: (v) => v.toFixed(1) + "m" });
      drawBarChart(document.getElementById("home-gdp"),
        GDP_SERIES.map((g) => ({ x: g.year, y: g.gdp })),
        { max: 24000, yFmt: (v) => (v / 1000).toFixed(0) + "k", labelFmt: (v) => v.toLocaleString("en-US") });
    },
  },

  population: {
    title: "Population",
    render() {
      return `
      <section class="page-head">
        <p class="eyebrow">People</p>
        <h1>Population</h1>
        <p class="lede">Indonesia is the world's fourth most populous country. Growth has slowed from over 1% a year a decade ago to about 0.8% — still roughly 2.3 million more people every year.</p>
      </section>
      ${kpiCards([
        { label: "Population, 2024", value: "281.6 million", sub: "BPS estimate", href: "#/population" },
        { label: "2020 census", value: "270.2 million", sub: "BPS, September 2020", href: "#/population" },
        { label: "Annual growth", value: "0.8%", sub: "2023–2024", href: "#/population" },
        { label: "Median age", value: "30.1 years", sub: "UN, 2024", href: "#/population" },
        { label: "Urban share", value: "58.8%", sub: "World Bank, 2024", href: "#/population" },
        { label: "Fertility rate", value: "2.1 children", sub: "per woman, 2023", href: "#/population" },
      ])}
      <div class="grid-2">
        ${chartCard("pop-trend", "Population, 2015–2024 (millions)", "IMF World Economic Outlook; 2020 census and 2024 estimate: BPS.")}
        <section class="card chart-card">
          <div class="card-head"><h3>Who Indonesians are by age</h3></div>
          ${donutSVG(AGE_GROUPS.map((a) => ({ label: a.group, value: a.share })))}
          <p class="source">World Bank, World Development Indicators, 2024. Two in three Indonesians are of working age (15–64).</p>
        </section>
      </div>
      <section class="card">
        <h2>Poverty is falling</h2>
        <p>The poverty rate has fallen in every release since 2021. In September 2024 it reached 8.57% — 24.06 million people — the lowest since BPS began publishing the series in 1960. The poverty line that month was Rp 595,243 per person per month. Urban poverty was 6.66%; rural poverty 11.34%.</p>
        <table class="facts"><tbody>
          ${POVERTY_SERIES.map((p) => `<tr><th>${esc(p.period)}</th><td>${p.value.toFixed(2)}% of the population in poverty</td><td>BPS</td></tr>`).join("")}
        </tbody></table>
        ${sourceLine("BPS, poverty releases March 2023 – March 2025.")}
      </section>
      <section class="card">
        <h2>The biggest provinces</h2>
        <p>West Java alone has 50.35 million people — more than Spain. The three Javanese provinces of West, Central and East Java hold about 130 million between them.</p>
        <p><a href="#/regions">Open the full provinces table →</a></p>
      </section>`;
    },
    draw() {
      drawLineChart(document.getElementById("pop-trend"),
        POPULATION_TREND.map((p) => ({ x: p.year, y: p.pop })),
        { min: 240, max: 290, yFmt: (v) => v.toFixed(0) + "m", labelFmt: (v) => v.toFixed(1) + "m" });
    },
  },

  economy: {
    title: "Economy",
    render() {
      return `
      <section class="page-head">
        <p class="eyebrow">Money</p>
        <h1>Economy</h1>
        <p class="lede">Southeast Asia's largest economy: Rp 22,139 trillion of output in 2024, growing 5.03% — the third straight year at or above 5%.</p>
      </section>
      ${kpiCards([
        { label: "GDP, 2024", value: "Rp 22,139 trillion", sub: "US$1.40 trillion · BPS", href: "#/economy" },
        { label: "GDP per person", value: "US$4,960", sub: "Rp 78.6 million · BPS, 2024", href: "#/economy" },
        { label: "GDP growth, 2024", value: "5.03%", sub: "BPS, year on year", href: "#/economy" },
        { label: "Inflation, 2024", value: "1.57%", sub: "BPS, year on year", href: "#/economy" },
        { label: "Unemployment", value: "4.91%", sub: "BPS Sakernas, Aug 2024", href: "#/economy" },
        { label: "Exports of goods", value: "US$266.3 bn", sub: "2024 · imports US$235.2 bn", href: "#/economy" },
      ])}
      ${chartCard("gdp-chart", "GDP at current prices, Rp trillion", "BPS, 2020–2024. Use the switch to see real growth instead.",
        `<div class="toggle" role="group" aria-label="GDP chart measure">
          <button type="button" data-gdp="level" class="on">GDP level</button>
          <button type="button" data-gdp="growth">Growth %</button>
        </div>`)}
      <div class="grid-2">
        <section class="card chart-card">
          <div class="card-head"><h3>What the economy is made of</h3></div>
          ${donutSVG(SECTOR_SHARES.map((s) => ({ label: s.sector, value: s.share })))}
          <p class="source">Shares of GDP, 2024 (World Bank / national accounts). Manufacturing alone is about 19% of GDP.</p>
        </section>
        <section class="card">
          <h3>Who works where</h3>
          <table class="facts"><tbody>
            ${EMPLOYMENT_SECTORS.map((e) => `<tr><th>${esc(e.sector)}</th><td>${e.share.toFixed(1)}% of workers</td><td>World Bank</td></tr>`).join("")}
            <tr><th>Informal work</th><td>About 58% of workers are informal</td><td>BPS, 2024</td></tr>
          </tbody></table>
          <p>Services employ half of all workers; agriculture still employs more than one in four, though it produces only about an eighth of GDP.</p>
        </section>
      </div>
      <div class="grid-2">
        ${chartCard("infl-chart", "Inflation, % year on year", "BPS consumer price index, 2020–2024. The 2022 spike (5.51%) followed the fuel-subsidy cut.")}
        ${chartCard("unemp-chart", "Unemployment, % of labour force", "BPS Sakernas, August each year, 2020–2024.")}
      </div>`;
    },
    draw() {
      const canvas = document.getElementById("gdp-chart");
      const drawLevel = () => drawBarChart(canvas,
        GDP_SERIES.map((g) => ({ x: g.year, y: g.gdp })),
        { max: 24000, yFmt: (v) => (v / 1000).toFixed(0) + "k", labelFmt: (v) => v.toLocaleString("en-US") });
      const drawGrowth = () => drawBarChart(canvas,
        GDP_SERIES.map((g) => ({ x: g.year, y: g.growth, color: g.growth < 0 ? "#b3402e" : "#0f5c3f" })),
        { min: -3, max: 6, yFmt: (v) => v.toFixed(0) + "%", labelFmt: (v) => v.toFixed(2) + "%" });
      drawLevel();
      document.querySelectorAll("[data-gdp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll("[data-gdp]").forEach((b) => b.classList.toggle("on", b === btn));
          if (btn.dataset.gdp === "growth") drawGrowth(); else drawLevel();
        });
      });
      drawLineChart(document.getElementById("infl-chart"),
        INFLATION_SERIES.map((p) => ({ x: p.year, y: p.value })),
        { color: "#d98a1f", yFmt: (v) => v.toFixed(0) + "%", labelFmt: (v) => v.toFixed(2) + "%" });
      drawLineChart(document.getElementById("unemp-chart"),
        UNEMPLOYMENT_SERIES.map((p) => ({ x: p.year, y: p.value })),
        { yFmt: (v) => v.toFixed(0) + "%", labelFmt: (v) => v.toFixed(2) + "%" });
    },
  },

  health: {
    title: "Health",
    render() {
      return `
      <section class="page-head">
        <p class="eyebrow">Wellbeing</p>
        <h1>Health</h1>
        <p class="lede">Indonesians live longer than ever: life expectancy reached 74.15 years in 2024. The Human Development Index rose to 75.02, its highest level on record.</p>
      </section>
      ${kpiCards([
        { label: "Life expectancy", value: "74.15 years", sub: "BPS, 2024", href: "#/health" },
        { label: "Women", value: "76.7 years", sub: "BPS, 2024", href: "#/health" },
        { label: "Men", value: "71.6 years", sub: "BPS, 2024", href: "#/health" },
        { label: "HDI", value: "75.02", sub: "BPS, 2024 · up 0.63 points", href: "#/health" },
        { label: "Stunting, under-5s", value: "21.5%", sub: "Ministry of Health SSGI, 2023", href: "#/health" },
        { label: "Fertility rate", value: "2.1", sub: "births per woman, 2023", href: "#/health" },
      ])}
      <div class="grid-2">
        ${chartCard("life-chart", "Life expectancy at birth, years", "BPS, 2024. The five-year gap between women and men is typical of the region.")}
        <section class="card">
          <h2>What the HDI is made of</h2>
          <p>The Human Development Index combines three things: a long and healthy life (life expectancy 74.15 years), knowledge (13.21 expected years of schooling, 8.85 mean years for adults), and a decent standard of living (adjusted real spending per person, up 3.71% in 2024). All three rose in 2024.</p>
          <p>Stunting — children under five too short for their age — affected 21.5% of under-fives in 2023, down from 24.4% in 2021. It remains the government's biggest nutrition target.</p>
          ${sourceLine("BPS HDI release, 15 November 2024; Ministry of Health SSGI 2023.")}
        </section>
      </div>`;
    },
    draw() {
      drawBarChart(document.getElementById("life-chart"), [
        { x: "Men", y: 71.6, color: "#2a7f7f" },
        { x: "All", y: 74.15, color: "#0f5c3f" },
        { x: "Women", y: 76.7, color: "#d98a1f" },
      ], { yFmt: (v) => v.toFixed(0), labelFmt: (v) => v.toFixed(2) + " yrs" });
    },
  },

  education: {
    title: "Education",
    render() {
      return `
      <section class="page-head">
        <p class="eyebrow">Learning</p>
        <h1>Education</h1>
        <p class="lede">A child starting school in Indonesia today can expect 13.21 years of schooling — more than a full year longer than a decade ago. Adults aged 25 and over average 8.85 years.</p>
      </section>
      ${kpiCards([
        { label: "Expected schooling", value: "13.21 years", sub: "BPS, 2024", href: "#/education" },
        { label: "Mean schooling, 25+", value: "8.85 years", sub: "BPS, 2024", href: "#/education" },
        { label: "Tertiary enrolment", value: "3,504", sub: "students per 100,000 people, 2023", href: "#/education" },
        { label: "Pupil–teacher, primary", value: "20 : 1", sub: "2023", href: "#/education" },
        { label: "Pupil–teacher, secondary", value: "21 : 1", sub: "2023", href: "#/education" },
        { label: "Literacy, 15+", value: "≈ 97%", sub: "BPS, 2023", href: "#/education" },
      ])}
      <div class="grid-2">
        ${chartCard("school-chart", "Years of schooling, 2024", "BPS HDI release, 2024. Expected years is what a child entering school today can expect; mean years is what adults actually completed.")}
        <section class="card">
          <h2>Reading the numbers</h2>
          <p>Expected years of schooling counts the years a child would spend in school if today's enrolment rates held. Mean years of schooling counts what today's adults actually finished — it rises slowly, because it only moves as older, less-schooled generations are replaced by younger ones.</p>
          <p>The gap between the two — 13.21 expected against 8.85 completed — is the clearest single picture of how fast Indonesian schooling has expanded in one generation.</p>
          ${sourceLine("BPS, Indonesia's Human Development Index 2024 release; UNESCO via Destatis for enrolment and pupil–teacher ratios.")}
        </section>
      </div>`;
    },
    draw() {
      drawBarChart(document.getElementById("school-chart"), [
        { x: "Mean years (25+)", y: 8.85, color: "#2a7f7f" },
        { x: "Expected years", y: 13.21, color: "#0f5c3f" },
      ], { yFmt: (v) => v.toFixed(0), labelFmt: (v) => v.toFixed(2) + " yrs" });
    },
  },

  environment: {
    title: "Environment & Energy",
    render() {
      return `
      <section class="page-head">
        <p class="eyebrow">Land, energy, climate</p>
        <h1>Environment &amp; Energy</h1>
        <p class="lede">The world's largest archipelago is also a resource giant: the biggest nickel producer on earth, the biggest palm-oil producer, and a coal exporter whose output hit a record in 2024 — while renewables still supply less than a fifth of its electricity.</p>
      </section>
      ${kpiCards([
        { label: "CO₂ per person", value: "2.9 tonnes", sub: "Global Carbon Budget, 2024", href: "#/environment" },
        { label: "Renewable electricity", value: "18%", sub: "of generation · Ember, 2024", href: "#/environment" },
        { label: "Coal production", value: "836 m tonnes", sub: "Ministry of Energy, 2024", href: "#/environment" },
        { label: "Nickel output", value: "> 50%", sub: "of world production · 2024", href: "#/environment" },
        { label: "Internet users", value: "72.8%", sub: "of the population · World Bank, 2024", href: "#/environment" },
        { label: "Mobile subscriptions", value: "117.6", sub: "per 100 people · World Bank, 2024", href: "#/environment" },
      ])}
      <section class="card">
        <h2>The energy mix, in words</h2>
        <p>Coal dominates Indonesian power: the country mined about 836 million tonnes in 2024, a record, and exports most of it. Renewable electricity — mostly hydro and geothermal, with solar growing from a small base — supplied about 18% of generation in 2024. Indonesia sits on the world's largest geothermal reserves and the planet's third-largest tropical rainforest, which is why its land-use emissions matter as much as its power stations.</p>
        <p>On the resource side, a 2020 ban on raw nickel-ore exports pushed processing onshore: Indonesia now produces more than half of the world's nickel, the metal at the heart of electric-vehicle batteries. It is also the world's largest producer of crude palm oil.</p>
        ${sourceLine("Ember Electricity Data Explorer 2024; Global Carbon Budget 2024; Ministry of Energy and Mineral Resources 2024; World Bank WDI 2024.")}
      </section>`;
    },
    draw() {},
  },

  regions: {
    title: "Regions",
    render() {
      const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
      return `
      <section class="page-head">
        <p class="eyebrow">38 provinces</p>
        <h1>Regions</h1>
        <p class="lede">The twelve largest provinces hold ${total.toFixed(2)} million people — ${(100 * total / 281.6).toFixed(1)}% of Indonesia. Search, filter by island, or click a column heading to sort.</p>
      </section>
      ${chartCard("prov-chart", "The twelve largest provinces (millions)", "BPS, population mid-2024.")}
      <section class="card">
        <div class="table-tools">
          <input id="prov-search" type="search" placeholder="Search a province or capital…" aria-label="Search provinces">
          <div class="filter-btns" role="group" aria-label="Filter by island">
            <button type="button" data-island="All" class="on">All islands</button>
            <button type="button" data-island="Java">Java</button>
            <button type="button" data-island="Sumatra">Sumatra</button>
            <button type="button" data-island="Sulawesi">Sulawesi</button>
          </div>
        </div>
        <div class="table-wrap">
        <table class="data-table" id="prov-table">
          <thead><tr>
            <th data-sort="name">Province ↕</th>
            <th data-sort="capital">Capital ↕</th>
            <th data-sort="island">Island ↕</th>
            <th data-sort="pop" class="num">Population ↕</th>
            <th data-sort="share" class="num">Share ↕</th>
          </tr></thead>
          <tbody id="prov-body"></tbody>
        </table>
        </div>
        <p class="source">BPS, population by province, mid-2024. Shares are of the national 281.6 million. The full 38-province list is published by BPS; this table shows the twelve largest.</p>
        <p id="prov-count" class="source"></p>
      </section>`;
    },
    draw() {
      drawHBarChart(document.getElementById("prov-chart"),
        [...PROVINCES].sort((a, b) => b.pop - a.pop).map((p) => ({ label: p.name, value: p.pop })),
        { valueFmt: (v) => v.toFixed(2) + "m", caption: "Population in millions, mid-2024" });
      const body = document.getElementById("prov-body");
      const count = document.getElementById("prov-count");
      const search = document.getElementById("prov-search");
      let island = "All";
      let sortKey = "pop";
      let sortDir = -1;
      function renderRows() {
        const q = search.value.trim().toLowerCase();
        let rows = PROVINCES.filter((p) =>
          (island === "All" || p.island === island) &&
          (!q || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)));
        rows = [...rows].sort((a, b) => {
          const av = sortKey === "share" ? a.pop : a[sortKey];
          const bv = sortKey === "share" ? b.pop : b[sortKey];
          return (typeof av === "string" ? av.localeCompare(bv) : av - bv) * sortDir;
        });
        body.innerHTML = rows.map((p) => `<tr>
          <td><b>${esc(p.name)}</b></td><td>${esc(p.capital)}</td><td>${esc(p.island)}</td>
          <td class="num">${p.pop.toFixed(2)} million</td>
          <td class="num">${(100 * p.pop / 281.6).toFixed(1)}%</td>
        </tr>`).join("") || `<tr><td colspan="5">No province matches — try another search.</td></tr>`;
        count.textContent = `Showing ${rows.length} of ${PROVINCES.length} provinces.`;
      }
      document.querySelectorAll("#prov-table th[data-sort]").forEach((th) => {
        th.addEventListener("click", () => {
          const key = th.dataset.sort;
          if (sortKey === key) sortDir *= -1; else { sortKey = key; sortDir = key === "pop" || key === "share" ? -1 : 1; }
          renderRows();
        });
      });
      document.querySelectorAll("[data-island]").forEach((btn) => {
        btn.addEventListener("click", () => {
          document.querySelectorAll("[data-island]").forEach((b) => b.classList.toggle("on", b === btn));
          island = btn.dataset.island;
          renderRows();
        });
      });
      search.addEventListener("input", renderRows);
      renderRows();
    },
  },

  about: {
    title: "About & methodology",
    render() {
      return `
      <section class="page-head">
        <p class="eyebrow">How this site works</p>
        <h1>About &amp; methodology</h1>
        <p class="lede">Nusantara Statistics is an original, independent statistics site about Indonesia. It is not affiliated with BPS — Statistics Indonesia, the government, or any other body. It exists to put the country's headline figures in one place, in plain language, with the source of every number printed next to it.</p>
      </section>
      <section class="card">
        <h2>How figures are chosen</h2>
        <ul class="bullets">
          <li>Every figure comes from a published source: BPS first, then the World Bank, the IMF, and the ministries that publish the underlying survey.</li>
          <li>Where two reputable sources disagree — for example the BPS population estimate (281.6 million for 2024) and the World Bank's (283.5 million) — the page says so and names which one it uses.</li>
          <li>Figures are shown with their year and their unit. A number without a year is not a statistic; it is a guess.</li>
          <li>Nothing on this site is fetched from the internet while you read it: all figures and charts are in the site's own files, so it works offline.</li>
        </ul>
      </section>
      <section class="card">
        <h2>Sources</h2>
        <ul class="bullets">
          ${SOURCES.map((s) => `<li><b>${esc(s.short)}</b> — ${esc(s.full)}</li>`).join("")}
        </ul>
      </section>
      <section class="card">
        <h2>What this site is not</h2>
        <p>It is not an official release and it does not republish any official publication. Headline figures are rounded for reading; the underlying tables are the source's own. If a figure here disagrees with a newer release, the newer release is right — this site was last updated on 26 November 2026.</p>
      </section>`;
    },
    draw() {},
  },
};
