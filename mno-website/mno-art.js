/* MNO art: puts the MNO illustrations on top of every 3D scene / video panel. */
(() => {
  const IMG = {night:"art/real-park-friends.webp",temple:"art/real-festive-street.webp",couple:"art/real-street-group.webp",pharmacy:"art/pharmacy.webp",
    sunset: "art/real-market.webp",
    bazaar: "art/bazaar-morning.webp",
    alert: "art/phone-walk-alert.webp",
    corner: "art/real-street-walk.webp",
    masala: "art/masala-bazaar.webp",
    park: "art/real-park-walk.webp",
    sofa: "art/real-cafe-group.webp",
    girl: "art/real-park-girl.webp",
  };
  // panel scene (+ camera) → picture
  const MAP = {
    "01|hero": "sunset", "14|phoneHero": "couple", "02|problem3": "sofa", "clip:swipe": "alert",
    "14|dive": "corner", "03|studioFace": "bazaar", "21|hall": "masala", "clip:speed": "couple",
    "05|table": "couple", "factory": "corner", "clip:street": "sunset", "clip:rain": "night",
    "clip:ikea": "temple", "clip:meteor": "night", "clip:shirt": "corner", "clip:nursery": "pharmacy",
    "clip:market": "masala", "clip:fifty": "corner", "clip:walkhome": "girl", "12|roof": "corner",
    "06": "bazaar", "07": "temple", "08": "night", "09": "pharmacy", "10": "sofa", "11": "park",
    "clip:invite": "sofa", "clip:invite,clip:shirt,video": "sofa",
  };
  const order = Object.keys(IMG);
  let n = 0;

  const css = `
.pnl>.mnoart{position:absolute;inset:0;z-index:1;border-radius:inherit;overflow:hidden;pointer-events:none;background:#ecebe5}
.pnl>.mnoart img{width:100%;height:100%;object-fit:cover;display:block;transform:scale(1.06);transition:transform 6s ease-out}
.pnl.mnoin>.mnoart img{transform:scale(1)}
.pnl>.in{z-index:2}
.pnl>.in:not([style*="position"]){isolation:isolate}
.pnl>.in .cap>h3,.pnl>.in>.bl>h2,.pnl>.in>h2.faster,.pnl>.in .endtxt h2{background:#fbfaf7;color:#111113;border:2px solid #111113;
  padding:.3em .55em .35em;box-shadow:4px 4px 0 #111113;display:inline-block;width:auto;max-width:100%}
.pnl>.in>.bl>h2 .eyebrow{display:block}
.pnl .hint{display:none!important}
#loader .mnoart{display:none}
.pnl.inset{display:none!important}
.tbar{display:none!important}
.redzone .nav .mnonav{filter:brightness(0)!important;transition:filter .3s}
#city .pnl .in h1,#city .pnl .in h1 *{color:#fff!important;-webkit-text-fill-color:#fff!important;text-shadow:0 2px 12px rgba(0,0,0,.55)}
#city .pnl.phone .chip,#city .pnl.phone .chip *{color:#fff!important}
#city .pnl.phone .chip{background:rgba(17,17,19,.72)!important;border-color:transparent!important}
.appicon{object-fit:contain;background:#fff}
#stack i.mnologo{background:#fff!important;display:grid;place-items:center;padding:3px;overflow:hidden}
#stack i.mnologo img{width:100%;height:100%;object-fit:contain}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function paint() {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("mnoin")), { threshold: 0.2 });
    document.querySelectorAll(".pnl[data-scene]").forEach((p) => {
      if (p.querySelector(":scope>.mnoart") || p.closest("#loader")) return;
      const s = p.dataset.scene, c = p.dataset.cam;
      const key = MAP[`${s}|${c}`] || MAP[s] || order[n++ % order.length];
      const box = document.createElement("div");
      box.className = "mnoart";
      box.innerHTML = `<img src="${IMG[key]}" alt="" loading="lazy" decoding="async">`;
      if (getComputedStyle(p).position === "static") p.style.position = "relative";
      p.prepend(box);
      io.observe(p);
    });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", paint) : paint();
})();
