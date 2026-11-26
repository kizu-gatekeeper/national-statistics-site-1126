// View rendering + hand-rolled SVG charts (no libraries, no network).
import {
  COUNTRY, HEADLINES, POPULATION_SERIES, AGE_GROUPS, GDP_GROWTH, GDP_SECTORS,
  INFLATION_SERIES, EXPORT_PARTNERS, PROVINCES, ISLAND_SHARES, SOCIAL, LABOUR, SOURCES,
} from "./data.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n, d = 1) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

// ---- chart helpers -------------------------------------------------------

export function barChart(series, { color = "#0e7490", unit = "", height = 240 } = {}) {
  const w = 720, padL = 46, padB = 26, padT = 14;
  const max = Math.max(...series.map((d) => d.value)) * 1.12;
  const min = Math.min(0, ...series.map((d) => d.value)) * 1.12;
  const iw = w - padL - 12, ih = height - padB - padT;
  const bw = iw / series.length;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let out = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Bar chart">`;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4, yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${w - 12}" y2="${yy}" stroke="#e3e8f2"/><text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#5b6a85">${fmt(v, Math.abs(v) < 10 ? 1 : 0)}</text>`;
  }
  series.forEach((d, i) => {
    const x = padL + i * bw + bw * 0.16, bwid = bw * 0.68;
    const top = y(Math.max(d.value, 0)), bot = y(Math.min(d.value, 0));
    out += `<rect x="${x}" y="${top}" width="${bwid}" height="${Math.max(bot - top, 1)}" rx="3" fill="${d.value < 0 ? "#b91c1c" : color}"><title>${esc(d.year)}: ${d.value}${unit}</title></rect>`;
    out += `<text x="${x + bwid / 2}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5b6a85">${d.year}</text>`;
  });
  return out + "</svg>";
}

export function lineChart(series, { color = "#b91c1c", unit = "", height = 240 } = {}) {
  const w = 720, padL = 46, padB = 26, padT = 14;
  const vals = series.map((d) => d.value);
  const max = Math.max(...vals) * 1.15, min = Math.min(...vals) * 0.55;
  const iw = w - padL - 14, ih = height - padB - padT;
  const x = (i) => padL + (i / (series.length - 1)) * iw;
  const y = (v) => padT + ih - ((v - min) / (max - min)) * ih;
  let out = `<svg class="chart" viewBox="0 0 ${w} ${height}" role="img" aria-label="Line chart">`;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4, yy = y(v);
    out += `<line x1="${padL}" y1="${yy}" x2="${w - 14}" y2="${yy}" stroke="#e3e8f2"/><text x="${padL - 6}" y="${yy + 4}" text-anchor="end" font-size="11" fill="#5b6a85">${fmt(v, 0)}</text>`;
  }
  const pts = series.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  out += `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>`;
  series.forEach((d, i) => {
    out += `<circle cx="${x(i)}" cy="${y(d.value)}" r="3.4" fill="${color}"><title>${d.year}: ${d.value}${unit}</title></circle>`;
    out += `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5b6a85">${d.year}</text>`;
  });
  return out + "</svg>";
}

export function hbars(rows, { key = "share", label = "sector", unit = "%", cls = "" } = {}) {
  const max = Math.max(...rows.map((r) => r[key]));
  return rows.map((r) => `
    <div class="bar-row"><span>${esc(r[label])}</span>
      <span class="bar-track"><span class="bar-fill ${cls}" style="display:block;width:${((r[key] / max) * 100).toFixed(1)}%"></span></span>
      <span class="bar-val">${fmt(r[key], 2).replace(/0$/, "")}${unit}</span></div>`).join("");
}

// ---- views ---------------------------------------------------------------

export function viewOverview() {
  const cards = HEADLINES.map((h) => `
    <article class="card"><div class="label">${esc(h.label)}</div>
      <div class="value">${esc(h.value)}</div><div class="delta">${esc(h.delta)}</div>
      <p class="note">${esc(h.note)}</p></article>`).join("");
  return `
  <div class="hero">
    <div class="kicker">National statistics · ${esc(COUNTRY.name)}</div>
    <h1>A country of 281 million people, in eight numbers.</h1>
    <p class="lede">Indonesia is the world's fourth most populous country and Southeast Asia's largest economy. This site gathers its headline statistics — population, economy, regions, health and education — into charts and tables you can explore, compare and check.</p>
  </div>
  <div class="grid cards">${cards}</div>
  <section class="block"><h2>Population keeps climbing — growth keeps slowing</h2>
    <p class="sub">From 119 million at the 1971 census to an estimated 281.6 million in mid-2024. The curve is still rising, but each decade adds a smaller percentage than the last: the demographic dividend window is open now.</p>
    <div class="panel"><h3>Population, millions (census &amp; estimates)</h3>${lineChart(POPULATION_SERIES, { unit: " million" })}</div>
  </section>
  <section class="block"><h2>Did you know?</h2>
    <div class="two-col">
      <div class="panel"><h3>More people than Brazil + Canada combined… almost</h3><p>Indonesia's 281.6 million people would make it the fourth-largest country on Earth by population — behind only India, China and the United States — spread across more than 17,000 islands and three time zones.</p></div>
      <div class="panel"><h3>A new capital is rising</h3><p>Nusantara, in East Kalimantan, is being built to relieve Jakarta — which is both congested and, in its northern districts, subsiding. East Kalimantan's density today: just 32 people per km², against Jakarta's 16,158.</p></div>
    </div>
  </section>
  <section class="block"><h2>Where to go next</h2>
    <div class="two-col">
      <div class="panel"><h3>Economy</h3><p>Growth bounced back after the 2020 contraction and has held near 5% since. See sector shares, inflation and export partners.</p><p><a href="#/economy">Explore the economy →</a></p></div>
      <div class="panel"><h3>Regions</h3><p>Java holds 56% of the people on 7% of the land. Browse all fifteen listed provinces, sort the table, and compare any two side by side.</p><p><a href="#/regions">Explore the regions →</a></p></div>
    </div>
  </section>`;
}

export function viewPopulation() {
  const censusRows = POPULATION_SERIES.map((d, i) => {
    const prev = POPULATION_SERIES[i - 1];
    const growth = prev ? (((d.value / prev.value) ** (1 / (d.year - prev.year)) - 1) * 100) : null;
    return `<tr><td>${d.year}</td><td class="num">${fmt(d.value)} million</td><td class="num">${growth === null ? "—" : fmt(growth, 2) + "% / yr"}</td></tr>`;
  }).join("");
  return `
  <div class="hero"><div class="kicker">Population</div><h1>281.6 million people, and counting more slowly</h1>
  <p class="lede">Annual growth has eased to about 0.8% — half the pace of the 1980s. The median age is near 30, and roughly 56% of Indonesians live in urban areas.</p></div>
  <section class="block"><h2>Census &amp; estimate series</h2>
    <div class="two-col">
      <div class="panel"><h3>Population, millions</h3>${lineChart(POPULATION_SERIES, { unit: " million" })}</div>
      <div class="panel"><h3>The table behind the chart</h3>
        <table class="data"><thead><tr><th>Year</th><th class="num">Population</th><th class="num">Avg. growth</th></tr></thead><tbody>${censusRows}</tbody></table>
        <p class="sr-note">Growth is the compound annual rate since the previous observation.</p></div>
    </div></section>
  <section class="block"><h2>Age structure, 2024</h2><p class="sub">A young but ageing population: about one in four Indonesians is under 15, while the 65+ share climbs every census.</p>
    <div class="panel">${hbars(AGE_GROUPS, { key: "share", label: "group" })}</div></section>
  <section class="block"><h2>People by island group</h2>
    <div class="panel">${hbars(ISLAND_SHARES, { key: "share", label: "island", cls: "red" })}
    <p class="sr-note">Java's 55.9% share on roughly 7% of the land area is the single most important fact in Indonesian regional policy — and the reason for the new capital, Nusantara, in East Kalimantan.</p></div></section>`;
}

export function viewEconomy() {
  return `
  <div class="hero"><div class="kicker">Economy</div><h1>Five-percent growth, low inflation, coal-to-nickel exports</h1>
  <p class="lede">Indonesia's GDP reached about US$1.40 trillion in 2024. Growth has averaged close to 5% for a decade, interrupted only by the 2020 pandemic contraction.</p></div>
  <section class="block"><h2>Real GDP growth, % year on year</h2>
    <div class="panel">${barChart(GDP_GROWTH, { unit: "%" })}
    <p class="sr-note">2020 (−2.07%) is the only contraction since the Asian financial crisis. The recovery since 2022 has been led by household consumption, commodity exports and a nickel downstreaming boom.</p></div></section>
  <section class="block"><h2>What the economy is made of — GDP by sector, 2024</h2>
    <div class="panel">${hbars(GDP_SECTORS, { key: "share", label: "sector" })}</div></section>
  <section class="block"><div class="two-col">
    <div><h2>Inflation, % (Dec y-on-y)</h2><div class="panel">${barChart(INFLATION_SERIES, { color: "#b45309", unit: "%", height: 220 })}
      <p class="sr-note">The 2022 spike to 5.51% followed subsidised-fuel price rises; by late 2024 inflation sat below the central bank's 2.5% midpoint.</p></div></div>
    <div><h2>Top export destinations, 2024</h2><div class="panel">${hbars(EXPORT_PARTNERS.map((p) => ({ sector: p.partner, share: p.value })), { key: "share", label: "sector", unit: "", cls: "amber" })}
      <p class="sr-note">US$ billion, FOB. China takes nearly a quarter of all exports — mostly coal, palm oil, iron and steel, and nickel products.</p></div></div>
  </div></section>
  <section class="block"><h2>Labour market snapshot — August 2024</h2>
    <div class="panel">${LABOUR.map((l) => `<div class="factline"><span>${esc(l.label)}</span><b>${esc(l.value)}</b></div>`).join("")}
    <p class="sr-note">The open unemployment rate of 4.91% is the lowest in the survey's modern series — but almost 58% of jobs remain informal, without contracts or social protection.</p></div></section>`;
}

export function viewRegions(sortKey = "pop", query = "") {
  const rows = PROVINCES
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.island.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sortKey === "name" ? a.name.localeCompare(b.name) : b[sortKey] - a[sortKey]));
  const body = rows.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.island)}</td><td>${esc(p.capital)}</td><td class="num">${fmt(p.pop)}</td><td class="num">${p.density.toLocaleString("en-US")}</td></tr>`).join("");
  return `
  <div class="hero"><div class="kicker">Regions</div><h1>38 provinces, one very crowded island</h1>
  <p class="lede">Fifteen of the largest provinces are listed below — together they hold about 218 million people. Jakarta packs 16,158 people into each square kilometre; Papua manages 14.</p></div>
  <section class="block">
    <div class="controls">
      <label>Sort by <select id="sortSel">
        <option value="pop" ${sortKey === "pop" ? "selected" : ""}>Population</option>
        <option value="density" ${sortKey === "density" ? "selected" : ""}>Density</option>
        <option value="name" ${sortKey === "name" ? "selected" : ""}>Name (A–Z)</option>
      </select></label>
      <label>Filter <input id="filterInp" type="search" placeholder="Province or island…" value="${esc(query)}"></label>
    </div>
    <div class="panel"><table class="data"><thead><tr><th>Province</th><th>Island</th><th>Capital</th><th class="num">Population (m)</th><th class="num">Density /km²</th></tr></thead>
    <tbody>${body || `<tr><td colspan="5">No province matches that filter.</td></tr>`}</tbody></table>
    <p class="sr-note">Population: mid-2024 estimates, millions. Density: people per km², rounded. Want a head-to-head? Open the <a href="#/compare">Compare</a> view.</p></div>
  </section>
  <section class="block"><h2>Population by island group</h2><div class="panel">${hbars(ISLAND_SHARES, { key: "share", label: "island", cls: "red" })}</div></section>`;
}

export function viewSociety() {
  return `
  <div class="hero"><div class="kicker">Health &amp; Education</div><h1>Living longer, learning longer, logging on</h1>
  <p class="lede">Life expectancy has reached 71.9 years, adult literacy 96.7%, and four in five Indonesians are online. The stubborn gaps: stunting still affects about one in five young children, and average schooling stops at 9.2 years.</p></div>
  <section class="block"><div class="grid cards">
    ${SOCIAL.map((s) => `<article class="card"><div class="label">${esc(s.label)}</div><div class="value" style="font-size:1.35rem">${esc(s.value)}</div><p class="note">${esc(s.detail)}</p></article>`).join("")}
  </div></section>
  <section class="block"><div class="callout"><h3 style="margin:.1rem 0">The stunting challenge</h3>
    <p>Child stunting — height far below the age standard, a marker of chronic under-nutrition — fell from 30.8% in 2018 to 21.5% in 2023. The government's target is 14%. It is the single social indicator most likely to decide whether Indonesia's demographic dividend pays off.</p></div></section>
  <section class="block"><h2>Education in brief</h2>
    <div class="panel">
      <div class="factline"><span>Adult literacy rate (15+)</span><b>96.7%</b></div>
      <div class="factline"><span>Youth literacy rate (15–24)</span><b>99.8%</b></div>
      <div class="factline"><span>Mean years of schooling</span><b>9.2 years</b></div>
      <div class="factline"><span>Expected years of schooling</span><b>13.4 years</b></div>
      <div class="factline"><span>Net enrolment, primary</span><b>97.9%</b></div>
      <div class="factline"><span>Net enrolment, senior secondary</span><b>65.8%</b></div>
      <div class="factline"><span>Human Development Index</span><b>0.728 (high)</b></div>
    </div></section>`;
}

export function viewCompare(aName, bName) {
  const opts = (sel) => PROVINCES.map((p) => `<option ${p.name === sel ? "selected" : ""}>${esc(p.name)}</option>`).join("");
  const card = (p) => p ? `<div class="panel"><h3>${esc(p.name)}</h3>
    <div class="factline"><span>Island</span><b>${esc(p.island)}</b></div>
    <div class="factline"><span>Capital</span><b>${esc(p.capital)}</b></div>
    <div class="factline"><span>Population</span><b>${fmt(p.pop)} million</b></div>
    <div class="factline"><span>Density</span><b>${p.density.toLocaleString("en-US")} /km²</b></div></div>` : "";
  const a = PROVINCES.find((p) => p.name === aName) || PROVINCES[6];
  const b = PROVINCES.find((p) => p.name === bName) || PROVINCES[14];
  const verdict = a && b ? `<div class="callout"><p><strong>${esc(a.name)}</strong> has ${fmt(Math.abs(a.pop - b.pop))} million ${a.pop >= b.pop ? "more" : "fewer"} people than <strong>${esc(b.name)}</strong>, and is ${fmt(Math.max(a.density, b.density) / Math.min(a.density, b.density), 1)}× as dense (${a.density >= b.density ? esc(a.name) : esc(b.name)} is the denser of the two).</p></div>` : "";
  return `
  <div class="hero"><div class="kicker">Compare</div><h1>Province vs province</h1>
  <p class="lede">Pick any two of the fifteen listed provinces and see them side by side.</p></div>
  <div class="controls">
    <label>Province A <select id="cmpA">${opts(a && a.name)}</select></label>
    <label>Province B <select id="cmpB">${opts(b && b.name)}</select></label>
  </div>
  <div class="two-col">${card(a)}${card(b)}</div>
  <section class="block">${verdict}</section>`;
}

export function viewAbout() {
  return `
  <div class="hero"><div class="kicker">Methodology &amp; Sources</div><h1>Where these numbers come from</h1>
  <p class="lede">Every figure on this site traces to a published statistical release. Values are rounded for display; for research or citation, use the original releases.</p></div>
  <section class="block"><div class="panel">
    ${SOURCES.map((s) => `<div class="factline"><span style="max-width:34%">${esc(s.series)}</span><b style="text-align:left;font-weight:500;max-width:62%">${esc(s.source)}</b></div>`).join("")}
  </div></section>
  <section class="block"><h2>Reading the numbers</h2><div class="panel">
    <p><strong>Census vs estimate.</strong> Indonesia counts everyone every ten years (last census: 2020, 270.2 million). Between censuses, BPS publishes mid-year estimates from its population projection — that is where 281.6 million for 2024 comes from.</p>
    <p><strong>Surveys.</strong> Poverty and social indicators come from Susenas (March round), jobs from Sakernas (February and August rounds). Survey figures carry sampling error; small year-to-year moves should be read with care.</p>
    <p><strong>Growth rates.</strong> GDP growth is measured at constant 2010 prices; levels and sector shares at current prices. Inflation is the December year-on-year change in the consumer price index.</p>
    <p><strong>About this site.</strong> Indonesia in Numbers is an original, independent showcase built for the make.fun national-statistics bounty. It is not affiliated with BPS or any government body, and it ships as plain static files — open the page source and every number is there in <code>data.js</code>.</p>
  </div></section>`;
}
