// Hash router for Indonesia in Numbers.
import { viewOverview, viewPopulation, viewEconomy, viewRegions, viewSociety, viewCompare, viewAbout } from "./views.js";

const app = document.getElementById("app");

function render() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [route, qs] = raw.split("?");
  const params = new URLSearchParams(qs || "");
  let html, nav = route || "overview";
  if (route === "" || route === "overview") html = viewOverview();
  else if (route === "population") html = viewPopulation();
  else if (route === "economy") html = viewEconomy();
  else if (route === "regions") html = viewRegions(params.get("sort") || "pop", params.get("q") || "");
  else if (route === "society") html = viewSociety();
  else if (route === "compare") html = viewCompare(params.get("a") || undefined, params.get("b") || undefined);
  else if (route === "about") html = viewAbout();
  else { html = viewOverview(); nav = "overview"; }
  app.innerHTML = html;
  document.querySelectorAll(".mainnav a").forEach((a) => a.classList.toggle("active", a.dataset.nav === nav));
  wire(route, params);
  window.scrollTo(0, 0);
}

function go(hash) { location.hash = hash; }

function wire(route, params) {
  if (route === "regions") {
    const sortSel = document.getElementById("sortSel");
    const filterInp = document.getElementById("filterInp");
    const update = () => {
      const q = new URLSearchParams({ sort: sortSel.value, q: filterInp.value });
      history.replaceState(null, "", `#/regions?${q}`);
      renderKeepFocus(filterInp.value);
    };
    sortSel.addEventListener("change", update);
    filterInp.addEventListener("input", update);
  }
  if (route === "compare") {
    const a = document.getElementById("cmpA"), b = document.getElementById("cmpB");
    const update = () => go(`#/compare?${new URLSearchParams({ a: a.value, b: b.value })}`);
    a.addEventListener("change", update);
    b.addEventListener("change", update);
  }
}

// Re-render the regions view after a filter keystroke without losing focus.
function renderKeepFocus(value) {
  const raw = location.hash.replace(/^#\/?/, "");
  const [route, qs] = raw.split("?");
  if (route !== "regions") return;
  const params = new URLSearchParams(qs || "");
  app.innerHTML = viewRegions(params.get("sort") || "pop", params.get("q") || "");
  const inp = document.getElementById("filterInp");
  const sel = document.getElementById("sortSel");
  inp.focus();
  inp.setSelectionRange(value.length, value.length);
  sel.addEventListener("change", () => { history.replaceState(null, "", `#/regions?${new URLSearchParams({ sort: sel.value, q: inp.value })}`); renderKeepFocus(inp.value); });
  inp.addEventListener("input", () => { history.replaceState(null, "", `#/regions?${new URLSearchParams({ sort: sel.value, q: inp.value })}`); renderKeepFocus(inp.value); });
}

window.addEventListener("hashchange", render);
render();
