/* MNO phone screens: overlays the app mockups with MNO screens. */
(() => {
  const css = `
.mnos{position:absolute;inset:0;z-index:50;background:#fff;color:#1b1b1b;font-family:Poppins,"Geist",system-ui,sans-serif;
  display:flex;flex-direction:column;overflow:hidden;border-radius:inherit;font-size:10px;line-height:1.25;text-align:left}
.mnos *{box-sizing:border-box;margin:0}
.mnos .sb{display:flex;justify-content:space-between;align-items:center;padding:7% 9% 2%;font-weight:600;font-size:1.15em}
.mnos .loc{display:flex;align-items:center;gap:6px;padding:2% 6%}
.mnos .loc svg{flex:none;width:13px;height:13px}
.mnos .loc div{flex:1;min-width:0}
.mnos .loc b{display:block;font-size:1.1em;font-weight:600}
.mnos .loc small{display:block;color:#666;font-size:.8em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mnos .coin{flex:none;border:1.5px solid #f2c94c;background:#fff6cf;color:#c89b00;border-radius:99px;padding:3px 7px;font-weight:600;font-size:.85em}
.mnos .search{margin:3% 6%;border-radius:99px;box-shadow:0 2px 10px rgba(0,0,0,.09);padding:8px 12px;color:#999;display:flex;gap:7px;align-items:center;font-size:.9em}
.mnos .chips{display:flex;gap:6px;padding:1% 4%;white-space:nowrap;overflow:hidden;font-size:.85em}
.mnos .chips span{padding:4px 9px;border-radius:99px;color:#555}
.mnos .chips .on{background:#0d6e98;color:#fff}
.mnos .chips .out{border:1.5px solid #0d6e98}
.mnos .banner{margin:3% 4% 1%;border-radius:9px;overflow:hidden;aspect-ratio:535/272}
.mnos .banner img,.mnos .card img{width:100%;height:100%;object-fit:cover;display:block}
.mnos .dots{display:flex;justify-content:center;gap:4px;margin:2px 0 4px}
.mnos .dots i{width:5px;height:5px;border-radius:5px;background:#ccc}.mnos .dots i:first-child{background:#0d6e98}
.mnos .grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;padding:0 4%;flex:1;overflow:hidden}
.mnos .card{border-radius:9px;overflow:hidden;background:#fbf7f4;box-shadow:0 1px 6px rgba(0,0,0,.07);position:relative}
.mnos .card .im{height:62px;background:#f3f3f3}
.mnos .card .tx{padding:5px 6px}
.mnos .card b{display:block;font-size:.85em;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mnos .card small{display:block;color:#777;font-size:.72em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mnos .card em{font-style:normal;font-size:.75em}.mnos .card em:before{content:"★ ";color:#f5a623}
.mnos .heart{position:absolute;top:4px;right:4px;width:15px;height:15px;border-radius:9px;background:#fff;display:grid;place-items:center;font-size:8px}
.mnos .nav{display:flex;justify-content:space-around;background:#fbf7f4;padding:6px 0 9%;font-size:.75em;color:#666;border-top:1px solid #eee}
.mnos .nav span{display:flex;flex-direction:column;align-items:center;gap:2px;position:relative}
.mnos .nav .on{color:#0d6e98;font-weight:600}
.mnos .nav i{font-style:normal;font-size:1.5em;line-height:1}
.mnos .badge{position:absolute;top:-4px;right:-2px;background:#e53935;color:#fff;border-radius:9px;font-size:.75em;padding:0 4px}
.mnos .hd{display:flex;align-items:center;gap:8px;padding:2% 6% 3%;border-bottom:1px solid #eee}
.mnos .hd img{width:30px;height:30px;border-radius:30px;object-fit:cover}
.mnos .hd b{display:block;font-size:1.1em}.mnos .hd small{color:#2e9e5b;font-size:.8em}
.mnos .msgs{flex:1;padding:5%;display:flex;flex-direction:column;gap:6px;font-size:.95em}
.mnos .me,.mnos .them{max-width:78%;padding:7px 10px;border-radius:12px}
.mnos .me{align-self:flex-end;background:#0d6e98;color:#fff;border-bottom-right-radius:3px}
.mnos .them{background:#f1f1f1;border-bottom-left-radius:3px}
.mnos .res{border:1.5px solid #0d6e98;border-radius:10px;padding:8px;margin-top:4px}
.mnos .res small{color:#0d6e98;font-weight:600}.mnos .res b{display:block;font-size:1.05em}.mnos .res p{color:#777;font-size:.8em}
.mnos .inp{margin:0 5% 3%;border-radius:99px;background:#f4f4f4;padding:8px 12px;color:#999;font-size:.9em}
.mnos .hero{height:38%;position:relative}.mnos .hero img{width:100%;height:100%;object-fit:cover}
.mnos .body{padding:5%;flex:1;display:flex;flex-direction:column;gap:6px}
.mnos .body h5{font-size:1.4em;font-weight:600}
.mnos .pill{display:inline-block;background:#e8f4ea;color:#2e7d4f;border-radius:99px;padding:2px 8px;font-size:.8em;font-weight:600}
.mnos .row{display:flex;justify-content:space-between;border-bottom:1px solid #eee;padding:6px 0;font-size:.9em}
.mnos .row span{color:#777}
.mnos .cta{margin-top:auto;background:#0d6e98;color:#fff;text-align:center;border-radius:99px;padding:9px;font-weight:600}
`;

  const pin = `<svg viewBox="0 0 24 24"><path fill="#111" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>`;
  const status = `<div class="sb"><span>8:02</span><span>▮▮▮ ◔</span></div>`;
  const nav = (on) =>
    `<div class="nav">${[["⌂", "Home"], ["♥", "Favorite"], ["✉", "Chat"], ["●", "Profile"]]
      .map(([i, l]) => `<span class="${l === on ? "on" : ""}"><i>${i}</i>${l}${l === "Chat" ? '<b class="badge">10</b>' : ""}</span>`)
      .join("")}</div>`;
  const card = (img, name, addr, rate) =>
    `<div class="card"><div class="im"><img src="brand/mno/${img}.webp" alt=""></div><span class="heart">♡</span>
     <div class="tx"><b>${name}</b><small>${addr}</small><em>${rate}</em></div></div>`;

  const screens = {
    home: () => `${status}
      <div class="loc">${pin}<div><b>Your Location</b><small>1732, 13th Main Rd, Banashankari Stage…</small></div><span class="coin">★ 213</span></div>
      <div class="search">⌕ Search for "Pharmacy"</div>
      <div class="chips"><span class="on">All</span><span class="out">Offers</span><span>Services</span><span>Apparels</span><span>Clinics</span></div>
      <div class="banner"><img src="brand/mno/banner.webp" alt="Your Neighbourhood, One Tap Away"></div>
      <div class="dots"><i></i><i></i><i></i></div>
      <div class="grid">
        ${card("hospital", "Sri Krishna Hospital", "29th cross, 17th main, near BNM", "4.4")}
        ${card("closed", "BNM Institute of Technology", "12th Main Road, 27th Cross", "4.5")}
        ${card("hostel", "Sunrise PG for Men", "24th Main, Banashankari 2nd St", "4.2")}
        ${card("closed", "Lakshmi Medicals", "13th Main Rd, BSK 2nd Stage", "4.6")}
      </div>${nav("Home")}`,
    chat: () => `${status}
      <div class="hd"><img src="brand/mno/hospital.webp" alt=""><div><b>Sri Krishna Hospital</b><small>● Online now</small></div></div>
      <div class="msgs">
        <div class="me">Hi! Is the OPD open this evening?</div>
        <div class="them">Yes, 5 to 8 pm. Dr. Rao is available today.</div>
        <div class="me">Great, can I book a slot at 6?</div>
        <div class="them">Done ✅ See you at 6.</div>
        <div class="res"><small>Booked for you</small><b>OPD visit · 6:00 pm</b><p>29th cross, 17th main · 450 m away</p></div>
      </div>
      <div class="inp">Type a message…</div>${nav("Chat")}`,
    place: () => `<div class="hero"><img src="brand/mno/hostel.webp" alt=""></div>
      <div class="body"><span class="pill">Open now · 300 m</span><h5>Sunrise PG for Men</h5>
        <div class="row"><span>Rating</span><b>★ 4.2</b></div>
        <div class="row"><span>Rent from</span><b>₹6,500/mo</b></div>
        <div class="row"><span>Address</span><b>24th Main, BSK</b></div>
        <div class="row"><span>Coins on visit</span><b>+20 ★</b></div>
        <div class="cta">Chat with owner</div></div>${nav("Favorite")}`,
  };

  const paint = (scr, key) => {
    if (!scr || scr.querySelector(".mnos-host")) return;
    if (getComputedStyle(scr).position === "static") scr.style.position = "relative";
    const host = document.createElement("div");
    host.className = "mnos-host";
    host.style.cssText = "position:absolute;inset:0;z-index:50;border-radius:inherit;overflow:hidden";
    const root = host.attachShadow({ mode: "open" });
    root.innerHTML = `<style>:host{all:initial}${css}</style><div class="mnos">${screens[key]()}</div>`;
    scr.appendChild(host);
  };

  const run = () => {
    const shot = (f) => () => `<img src="brand/screens/${f}" alt="" style="display:block;width:100%;height:100%;object-fit:cover;object-position:top">`;
    Object.assign(screens, { s_talk: shot("talk.webp"), s_home: shot("home.webp?v=2"), s_food: shot("restaurant.webp"), s_temple: shot("temple.webp"), s_rewards: shot("rewards.png"), s_profile: shot("profile.png") });
    paint(document.querySelector(".ophone .scr"), "s_home");
    const ph = document.querySelectorAll(".phones .scr");
    ["s_talk", "s_food", "s_temple", "s_profile"].forEach((k, i) => paint(ph[i], k));
  };
  run();
  window.addEventListener("load", run);
  setTimeout(run, 1500);
})();
