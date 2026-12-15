// Updates page: show one platform's history (iPhone & iPad, Mac, Apple TV or Apple Vision Pro), or all of them.
// Each release says its platform in data-platform; faders.app/updates?platform=mac links straight to one.
"use strict";
(() => {
  const bar = document.querySelector(".platforms");
  if (!bar) return;
  const releases = [...document.querySelectorAll(".release[data-platform]")];
  const buttons = [...bar.querySelectorAll("button[data-show]")];
  const empty = document.querySelector(".platforms-empty");
  const show = (platform, remember) => {
    if (!buttons.some((b) => b.dataset.show === platform)) platform = "all";
    let shown = 0;
    for (const release of releases) {
      const match = platform === "all" || release.dataset.platform === platform;
      release.hidden = !match;
      if (match) shown++;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.show === platform));
    if (empty) empty.hidden = shown > 0;
    if (remember) {
      const url = new URL(location.href);
      if (platform === "all") url.searchParams.delete("platform"); else url.searchParams.set("platform", platform);
      history.replaceState(null, "", url);
    }
  };
  for (const button of buttons) button.addEventListener("click", () => show(button.dataset.show, true));
  bar.hidden = false;
  // A link to one release (#mac-1-1) shows that release's platform.
  const linked = location.hash && document.getElementById(location.hash.slice(1));
  show(new URLSearchParams(location.search).get("platform") || linked?.dataset.platform || "all", false);
})();
