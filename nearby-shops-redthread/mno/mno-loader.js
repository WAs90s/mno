/* MNO loading screen.
   One screen only: the site's 3D doll in the centre, the MNO wordmark,
   a red thread, and two sign-holders strolling in. No questions asked. */
(() => {
  window.__akaiSkipGate = true; // never show the "find my street?" question
  const INK = "#2b2421", RED = "#0b8fc4";

  const keeper = (sign, flip) => `
    <svg viewBox="-110 -200 220 330" class="mnoL-c" style="${flip ? "transform:scaleX(-1)" : ""}">
      <g>
        <rect class="l1" x="-26" y="40" width="20" height="70" rx="8" fill="#3a2c25" stroke="${INK}" stroke-width="4"/>
        <rect class="l2" x="6" y="40" width="20" height="70" rx="8" fill="#3a2c25" stroke="${INK}" stroke-width="4"/>
      </g>
      <path d="M-40 -14 H40 L46 54 H-46 Z" fill="${flip ? "#3aa35b" : "#f2a33a"}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cy="-56" r="40" fill="#c98a5e" stroke="${INK}" stroke-width="4"/>
      <path d="M-40 -70 L-30 -96 H30 L40 -70 Q0 -84 -40 -70 Z" fill="#3a2c25" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="-13" cy="-58" r="4.5" fill="${INK}"/><circle cx="13" cy="-58" r="4.5" fill="${INK}"/>
      <path d="M-18 -38 Q0 -30 18 -38" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
      <g transform="rotate(${flip ? -3 : 3})${flip ? " scale(-1 1)" : ""}">
        <rect x="-78" y="-18" width="156" height="78" rx="4" fill="#fbfaf7" stroke="${INK}" stroke-width="4"/>
        <text x="0" y="40" text-anchor="middle" font-family="Geist, system-ui, sans-serif" font-weight="600" font-size="46" fill="${RED}" letter-spacing="-2">${sign}</text>
      </g>
    </svg>`;

  const css = `
#loader{background:#dcedf6!important}
#loader .mkarrows,#loader .mkstage,#loader #makercv{display:none!important}
.ophone .twin3d,.ophone>canvas{display:none!important}
#loader .gate{display:none!important}
#loader .ld>b{color:${RED};letter-spacing:-.04em}
#loader .lj{color:${RED}!important}
#loader .mnoL-thread{position:absolute;left:0;bottom:6vh;width:100%;height:30vh;pointer-events:none;z-index:0}
#loader .mnoL-thread path{fill:none;stroke:${RED};stroke-width:4;stroke-linecap:round;stroke-dasharray:2600;stroke-dashoffset:2600;
  animation:mnoDraw 2.2s ease-out .2s forwards}
#loader .mnoL-l,#loader .mnoL-r{position:absolute;bottom:6vh;height:34vh;z-index:1;pointer-events:none}
#loader .mnoL-l{left:12vw;animation:mnoInL 1.8s cubic-bezier(.25,.8,.3,1) .1s both}
#loader .mnoL-r{right:12vw;animation:mnoInR 1.8s cubic-bezier(.25,.8,.3,1) .3s both}
#loader .mnoL-c{height:100%;width:auto;overflow:visible}
#loader .mnoL-l .l1,#loader .mnoL-r .l1{animation:mnoLeg .32s ease-in-out .1s 6 alternate;transform-origin:-15px 40px}
#loader .mnoL-l .l2,#loader .mnoL-r .l2{animation:mnoLeg .32s ease-in-out .1s 6 alternate-reverse;transform-origin:15px 40px}
@keyframes mnoDraw{to{stroke-dashoffset:0}}
@keyframes mnoInL{from{transform:translateX(-60vw)}to{transform:none}}
@keyframes mnoInR{from{transform:translateX(60vw)}to{transform:none}}
@keyframes mnoLeg{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
@media (max-width:700px){#loader .mnoL-l,#loader .mnoL-r{height:20vh}}
@media (prefers-reduced-motion:reduce){#loader .mnoL-l,#loader .mnoL-r,#loader .mnoL-thread path{animation-duration:.01s!important}}`;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const mount = () => {
    const ld = document.getElementById("loader");
    if (!ld || ld.querySelector(".mnoL-thread")) return;
    ld.insertAdjacentHTML("beforeend",
      `<svg class="mnoL-thread" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path d="M-20 260 C 220 120, 380 300, 600 200 S 980 60, 1220 180"/></svg>`);
  };
  document.getElementById("loader") ? mount() : document.addEventListener("DOMContentLoaded", mount);
})();
