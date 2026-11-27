// Router for Nusantara Statistics. Hash routes only, so the whole site is one
// static page: #/ is home, #/population, #/economy, #/health, #/education,
// #/environment, #/regions, #/about.
import { VIEWS } from "./views.js";

const NAV = [
  ["", "Home"],
  ["population", "Population"],
  ["economy", "Economy"],
  ["health", "Health"],
  ["education", "Education"],
  ["environment", "Environment"],
  ["regions", "Regions"],
  ["about", "About"],
];

const navEl = document.getElementById("nav");
const mainEl = document.getElementById("main");

navEl.innerHTML = NAV.map(([slug, label]) =>
  `<a href="#/${slug}" data-route="${slug}">${label}</a>`).join("");

function route() {
  const slug = location.hash.replace(/^#\/?/, "").split("/")[0] || "";
  const view = VIEWS[slug] || VIEWS.home;
  const key = VIEWS[slug] ? slug : "";
  navEl.querySelectorAll("a").forEach((a) =>
    a.classList.toggle("active", a.dataset.route === key));
  mainEl.innerHTML = view.render();
  document.title = `${view.title} · Nusantara Statistics — Indonesia in numbers`;
  view.draw();
  window.scrollTo(0, 0);
  navEl.classList.remove("open");
}

document.getElementById("menu-btn").addEventListener("click", () => {
  navEl.classList.toggle("open");
});

window.addEventListener("hashchange", route);
route();
