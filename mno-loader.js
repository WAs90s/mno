/* MNO loading screen - FAST VERSION
   Shows MNO wordmark and loading indicator only, no cursor/character */
(() => {
  window.__akaiSkipGate = true; // never show the "find my street?" question
  const INK = "#2b2421", RED = "#0b8fc4";

  const css = `
#loader{background:#dcedf6!important}
#loader .mkarrows,#loader .mkstage,#loader #makercv{display:none!important}
.ophone .twin3d,.ophone>canvas{display:none!important}
#loader .gate{display:none!important}
#loader .ld>b{color:${RED};letter-spacing:-.04em}
#loader .lj{color:${RED}!important}
#loader .lprog{display:none!important}
#loader .lline{display:none!important}
#loader .mnold{display:block!important;height:80px!important;width:335px!important;max-width:80vw!important;object-fit:contain;margin:0 auto;animation:mnoFadeIn 0.3s ease-out}
@keyframes mnoFadeIn{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}
@media (prefers-reduced-motion:reduce){#loader .mnold{animation-duration:.01s!important}}`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  // Auto-hide loader after 500ms
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.style.opacity = "0";
      loader.style.transition = "opacity 0.2s ease-out";
      setTimeout(() => {
        loader.style.display = "none";
        document.body.classList.add("entered");
      }, 200);
    }
  }, 500);
})();
