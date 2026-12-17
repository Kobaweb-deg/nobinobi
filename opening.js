const opening = document.querySelector(".opening");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const openingContent = [...document.querySelectorAll(".home-header, .site-header, .mobile-quick-nav, main, footer")];
let openingTimer;
let openingFinished = false;
function finishOpening(skip = false) {
  if (openingFinished) return;
  openingFinished = true;
  window.clearTimeout(openingTimer);
  document.body.classList.remove("opening-active");
  document.body.classList.add("opening-complete");
  openingContent.forEach(element => element.inert = false);
  if (skip) {
    document.body.classList.add("opening-skipped");
    opening.hidden = true;
  } else {
    window.setTimeout(() => opening.hidden = true, 600);
  }
}
if (reducedMotion.matches || window.location.hash) {
  finishOpening(true);
} else {
  document.body.classList.add("opening-active");
  opening.hidden = false;
  openingContent.forEach(element => element.inert = true);
  openingTimer = window.setTimeout(() => finishOpening(), 8500);
}
opening.addEventListener("click", () => finishOpening(true));
window.addEventListener("keydown", event => {
  if (event.key === "Escape") finishOpening(true);
});
reducedMotion.addEventListener("change", event => {
  if (event.matches) finishOpening(true);
});

