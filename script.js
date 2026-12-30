const navToggle = document.querySelector(".nav-toggle");
const siteNavigation = document.querySelector("#site-navigation");

function setNavigationOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  siteNavigation.classList.toggle("is-open", isOpen);
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setNavigationOpen(!isOpen);
});

siteNavigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setNavigationOpen(false);
});

let resizeTimer;

window.addEventListener("resize", () => {
  siteNavigation.classList.add("no-transition");
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    siteNavigation.classList.remove("no-transition");
  }, 200);
});

// Makes the chart's iframe as tall as the chart inside it
const chartFrame = document.querySelector(".chart-frame");

// carbon.html sends its height in a message
window.addEventListener("message", (event) => {
  if (event.source === chartFrame.contentWindow) { // only listen to our own chart
    chartFrame.style.height = `${event.data.chartHeight}px`;
  }
});

// Ask for the height, in case the chart was ready before this script
chartFrame.contentWindow.postMessage("send height", "*");
