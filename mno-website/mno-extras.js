/* MNO extras: hides the scoreboard cards and adds the "What does MNO stand for?" guess. */
(() => {
  const RED = "#0b8fc4", INK = "#111113";
  // sha-256 of the normalised answer, so the expansion never appears on the page
  const ANSWER = "e359cb57aab420b90d8c50a36874a44a500d62564539835713bff9d04c5a1183";

  const css = `
#lives aside.card.log{display:none!important}
#lives .lives{grid-template-columns:1fr!important}
.mnoq{padding:clamp(4rem,9vw,8rem) var(--g,1.5rem);display:grid;place-items:center;text-align:center}
.mnoq .card{max-width:40rem;width:100%;padding:clamp(1.6rem,4vw,2.6rem);position:relative}
.mnoq h2{font-size:clamp(2rem,5vw,3.4rem);letter-spacing:-.04em;line-height:1;margin:.4rem 0 .8rem}
.mnoq h2 em{font-style:normal;color:${RED}}
.mnoq p.lead{margin:0 auto 1.4rem;max-width:30rem}
.mnoq form{display:flex;gap:.6rem;flex-wrap:wrap;justify-content:center}
.mnoq input{flex:1 1 16rem;min-width:0;font:inherit;font-size:1.05rem;padding:.85rem 1rem;border:2px solid ${INK};border-radius:.5rem;background:#fbfaf7;color:${INK}}
.mnoq input:focus{outline:3px solid rgba(11,143,196,.35);outline-offset:2px}
.mnoq .letters{display:flex;justify-content:center;gap:.6rem;margin:1.2rem 0 0}
.mnoq .letters span{width:3rem;height:3rem;display:grid;place-items:center;border:2px solid ${INK};border-radius:.5rem;font-weight:600;font-size:1.4rem;background:#fbfaf7}
.mnoq .letters span.ok{background:${RED};color:#fff;border-color:${RED}}
.mnoq form button{font:inherit;font-weight:600;font-size:1rem;padding:.85rem 1.4rem;border:2px solid ${INK};border-radius:.5rem;background:${RED};color:#fff;cursor:pointer;box-shadow:3px 3px 0 ${INK}}
.mnoq form button:disabled{opacity:.6;cursor:default}
.mnoq .msg{min-height:1.6em;margin:1rem 0 0;font-weight:500}
.mnoq .msg.win{color:${RED};font-size:1.25rem}
.mnoq .shake{animation:mnoShake .4s}
@keyframes mnoShake{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}
#mnoConfetti{position:fixed;inset:0;pointer-events:none;z-index:2147483001}`;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  const norm = (s) => s.toLowerCase()
    .replace(/neighborhood/g, "neighbourhood")
    .replace(/organisation/g, "organization")
    .replace(/[^a-z]/g, "");
  const sha = async (s) => {
    const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
  };

  function confetti() {
    const cv = document.createElement("canvas");
    cv.id = "mnoConfetti";
    document.body.appendChild(cv);
    const c = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    const W = (cv.width = innerWidth * dpr), H = (cv.height = innerHeight * dpr);
    const cols = [RED, "#f2a33a", "#3aa35b", "#2f7de1", "#d84a8c", "#111113", "#fbfaf7"];
    const P = Array.from({ length: 220 }, (_, i) => {
      const fromLeft = i % 2 === 0;
      return {
        x: fromLeft ? 0 : W, y: H * 0.75,
        vx: (fromLeft ? 1 : -1) * (6 + Math.random() * 14) * dpr,
        vy: -(14 + Math.random() * 16) * dpr,
        w: (6 + Math.random() * 8) * dpr, h: (8 + Math.random() * 10) * dpr,
        r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        col: cols[i % cols.length],
      };
    });
    const t0 = performance.now();
    (function frame(now) {
      c.clearRect(0, 0, W, H);
      for (const p of P) {
        p.vy += 0.45 * dpr; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        c.save(); c.translate(p.x, p.y); c.rotate(p.r); c.fillStyle = p.col;
        c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); c.restore();
      }
      if (now - t0 < 4500) requestAnimationFrame(frame); else cv.remove();
    })(t0);
  }

  function mount() {
    const top = document.getElementById("top");
    if (!top || document.getElementById("mnoq")) return;
    const sec = document.createElement("section");
    sec.className = "sec mnoq";
    sec.id = "mnoq";
    sec.innerHTML = `
      <div class="card">
        <p class="label">A small question</p>
        <h2>What does <em>MNO</em> stand for?</h2>
        <p class="lead">Take a guess. Get it right and we’ll throw a little party.</p>
        <form autocomplete="off">
          <input type="text" name="guess" placeholder="M… N… O…" aria-label="What does MNO stand for?" maxlength="80">
          <button type="submit">Check</button>
        </form>
        <div class="letters" aria-hidden="true"><span>M</span><span>N</span><span>O</span></div>
        <p class="msg" role="status" aria-live="polite"></p>
      </div>`;
    top.after(sec);
    setTimeout(() => dispatchEvent(new Event("resize")), 50);

    const form = sec.querySelector("form"), input = sec.querySelector("input"),
      msg = sec.querySelector(".msg"), boxes = sec.querySelectorAll(".letters span"), card = sec.querySelector(".card");
    let tries = 0;

    input.addEventListener("input", () => {
      // light up a letter when the matching word starts with it (shows nothing of the answer)
      const words = input.value.trim().split(/\s+/).filter(Boolean);
      boxes.forEach((b, i) => b.classList.toggle("ok", (words[i] || "")[0]?.toUpperCase() === b.textContent));
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = norm(input.value);
      if (!v) return;
      if ((await sha(v)) === ANSWER) {
        msg.className = "msg win";
        msg.textContent = "You got it! Welcome to the neighbourhood. 🎉";
        boxes.forEach((b) => b.classList.add("ok"));
        input.disabled = true;
        form.querySelector("button").disabled = true;
        confetti();
      } else {
        tries++;
        msg.className = "msg";
        msg.textContent = tries < 3 ? "Not quite. Try again." : "Not quite. Hint: think about where you live, and who runs it.";
        card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
      }
    });
  }
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", mount) : mount();
})();



/* Shop section: choose area -> scan (no scroll steps) */
(()=>{
const css=`#flowcard>header,#flowcard>.view,#flowcard>footer{display:none!important}
#flowcard{display:block!important;overflow:auto;background:#fbfaf7!important;position:relative;z-index:2}
.connect .sticky{--m:0!important}
.studiop .monolog,.studiop .hint{display:none!important}
.mnopane{display:flex;flex-direction:column;gap:.8rem}
.mnopane[hidden]{display:none!important}
.mnoqa{cursor:pointer;border:0;font-size:.85rem!important}
.mnoqa:hover{background:var(--ink);color:var(--card)}
.mnostat{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.mnostat>div{border:1.5px solid var(--line);border-radius:.8rem;padding:.6rem .75rem}
.mnostat b{display:block;font-size:1.5rem;line-height:1.1;color:var(--ink)}
.mnostat span{font-size:.8rem;color:var(--muted)}
.mnotrack{height:6px;border-radius:9px;background:#e6f4fa;overflow:hidden;margin-top:.3rem}.mnotrack span{display:block;height:100%;background:#0b8fc4}.mnocats{display:flex;flex-wrap:wrap;gap:.35rem}
.mnocats span{font-size:.78rem;padding:.3rem .55rem;border-radius:999px;background:#e6f4fa;color:#0b6f97;opacity:0;transform:translateY(6px);transition:.35s}
.mnocats span.mnoin{opacity:1;transform:none}
.mnomap{position:absolute;inset:0;z-index:3;background:#e8eef0;pointer-events:none;overflow:hidden;border-radius:inherit}
.mnomap .mnobg{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:auto}.mnomap .ring,.mnomap .pin{z-index:2}.mnomap .ring,.mnomap .pin{pointer-events:none}.mnomap .ring{position:absolute;left:50%;top:55%;width:10px;height:10px;margin:-5px;border-radius:50%;border:3px solid #0b8fc4;opacity:0}
.mnomap.on .ring{animation:mnoring 2.4s ease-out infinite}
.mnomap.on .ring:nth-child(2){animation-delay:.8s}.mnomap.on .ring:nth-child(3){animation-delay:1.6s}
@keyframes mnoring{0%{opacity:.9;width:10px;height:10px;margin:-5px}100%{opacity:0;width:70vmin;height:70vmin;margin:-35vmin}}
.mnomap .pin{position:absolute;width:26px;height:26px;margin:-26px 0 0 -13px;border-radius:50% 50% 50% 0;transform:rotate(-45deg) scale(0);background:#0b8fc4;border:2.5px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.35);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.mnomap .pin.in{transform:rotate(-45deg) scale(1)}
.mnomap .tag{position:absolute;left:1rem;bottom:1rem;background:#111113;color:#fff;border-radius:999px;padding:.45rem .8rem;font:500 .9rem var(--sans);opacity:0;transition:opacity .4s}
.mnomap.on .tag{opacity:1}`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const BLR="https://maps.google.com/maps?q=Bengaluru,+Karnataka&z=11&output=embed";const AREAS={"Banashankari 2nd Stage":{img:"https://maps.google.com/maps?q=Banashankari+2nd+Stage,+Bengaluru&z=16&output=embed",shops:126,items:18420,open:84,nb:2140,cats:["Kirana","Bakery","Pharmacy","Tailor","Salon","Hardware","Clinic","Temple","Chai"]},
"Jayanagar 8th Block":{img:"https://maps.google.com/maps?q=Jayanagar+8th+Block,+Bengaluru&z=16&output=embed",shops:98,items:14960,open:71,nb:1785,cats:["Kirana","Bakery","Pharmacy","Florist","Salon","Restaurant","Clinic","Stationery"]}};
const match=v=>{v=v.toLowerCase().replace(/[^a-z0-9]/g,"");if(v.includes("banashankari")||v.includes("bsk"))return"Banashankari 2nd Stage";if(v.includes("jayanagar")||v.includes("jaynagar"))return"Jayanagar 8th Block";return null};
let timers=[];const clear=()=>{timers.forEach(clearTimeout);timers=[]};
const go=()=>{const f=document.getElementById("mnogf"),pnl=document.querySelector(".studiop");if(!f||!pnl)return setTimeout(go,300);
let map=pnl.querySelector(".mnomap");if(!map){map=document.createElement("div");map.className="mnomap";map.innerHTML='<iframe class="mnobg" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe><i class="ring"></i><i class="ring"></i><i class="ring"></i><span class="tag"></span>';pnl.appendChild(map);map.querySelector(".mnobg").src=BLR}
const gate=document.getElementById("mnogate"),scan=document.getElementById("mnoscan"),msg=document.getElementById("mnogmsg");
const reset=()=>{clear();map.classList.remove("on");map.querySelector(".mnobg").src=BLR;map.querySelectorAll(".pin").forEach(p=>p.remove());scan.hidden=true;gate.hidden=false;msg.textContent="";document.getElementById("mnogi").value=""};
const run=a=>{const d=AREAS[a];window.__mnoConfetti&&window.__mnoConfetti();clear();gate.hidden=true;scan.hidden=false;document.getElementById("mnoarea").textContent=a;
document.getElementById("mnodone").style.opacity=0;const cats=document.getElementById("mnocats");cats.innerHTML=d.cats.map(c=>"<span>"+c+"</span>").join("");
map.querySelector(".tag").textContent="Scanning "+a+"…";map.querySelectorAll(".pin").forEach(p=>p.remove());map.classList.add("on");map.querySelector(".mnobg").src=d.img;
let seed=a.length*97;const rnd=()=>{seed=(seed*9301+49297)%233280;return seed/233280};
for(let i=0;i<14;i++){const p=document.createElement("i");p.className="pin";p.style.left=(8+rnd()*84)+"%";p.style.top=(22+rnd()*68)+"%";map.appendChild(p);timers.push(setTimeout(()=>p.classList.add("in"),250+i*170))}
[...cats.children].forEach((c,i)=>timers.push(setTimeout(()=>c.classList.add("mnoin"),300+i*200)));
const t0=performance.now(),D=2600;const tick=()=>{const k=Math.min(1,(performance.now()-t0)/D),e=1-Math.pow(1-k,3);
document.getElementById("mnopct").textContent=Math.round(e*100)+"%";document.getElementById("mnobar").style.width=e*100+"%";
scan.querySelectorAll(".mnostat b").forEach(b=>b.textContent=Math.round(d[b.dataset.k]*e).toLocaleString("en-IN"));
if(k<1)timers.push(setTimeout(tick,40));else{map.querySelector(".tag").textContent=a+" · "+d.shops+" shops";document.getElementById("mnodone").style.opacity=1}};tick()};
f.addEventListener("submit",e=>{e.preventDefault();const v=document.getElementById("mnogi").value.trim();if(!v){document.getElementById("mnogi").focus();return}
const a=match(v);if(a)return run(a);msg.innerHTML="<b>Coming soon to "+v.replace(/[<>&]/g,"")+".</b> We\u2019ll be there soon."});
document.querySelectorAll(".mnoqa").forEach(b=>b.addEventListener("click",()=>run(b.dataset.a)));
document.getElementById("mnoback").addEventListener("click",reset);};go();})();

/* Finale: no zoom animation, stays zoomed out */
(()=>{const s=document.createElement("style");s.textContent=".finale .sticky{--g:clamp(0,calc(var(--k,0) * 2.5),1)!important}.finale .ftxt{display:none!important}.finale .pnl img,.finale .pnl video,.finale .pnl canvas{transform:none!important;transition:none!important}";document.head.appendChild(s)})();
/* Get the app: choose Android or iOS */
(()=>{const st=document.createElement("style");st.textContent="#mnopick{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(17,17,19,.55)}#mnopick[hidden]{display:none}#mnopick .bx{background:#fbfaf7;border-radius:1.2rem;padding:1.8rem;width:min(22rem,90vw);display:grid;gap:.8rem;box-shadow:0 0 0 1.5px #111113,.4rem .4rem 0 #111113;text-align:center}#mnopick h3{margin:0 0 .3rem;font-size:1.6rem}#mnopick a{display:block;padding:.9rem;border-radius:999px;background:#111113;color:#fff;text-decoration:none;font-weight:500}#mnopick a.ios{background:#0b8fc4}#mnopick button{background:none;border:0;color:#6b6b6b;cursor:pointer;font:inherit}";document.head.appendChild(st);
const d=document.createElement("div");d.id="mnopick";d.hidden=true;d.innerHTML='<div class="bx" role="dialog" aria-modal="true" aria-label="Get the app"><h3>Get MNO</h3><p style="margin:0;color:#6b6b6b">Which phone do you use?</p><a class="and" href="https://play.google.com/store/apps/details?id=com.wa.mno&pli=1" target="_blank" rel="noopener">Android · Google Play</a><a class="ios" href="https://apps.apple.com/app/id6754495909" target="_blank" rel="noopener">iPhone · App Store</a><button type="button">Not now</button></div>';
const close=()=>{d.hidden=true;window.__lenis?.start?.()};d.addEventListener("click",e=>{if(e.target===d||e.target.closest("button")||e.target.closest("a"))close()});document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
const add=()=>document.body?document.body.appendChild(d):setTimeout(add,100);add();
window.__mnoPick=()=>{d.hidden=false;window.__lenis?.stop?.()};})();
document.addEventListener("click",e=>{const b=e.target.closest(".navlive, a, button");if(!b||!window.__mnoPick)return;if(b.matches(".navlive")||/^\s*Get the app\s*$/i.test(b.textContent)&&!b.closest("#wl")){e.preventDefault();e.stopImmediatePropagation();window.__mnoPick()}},true);

window.__mnoConfetti=()=>{const C=["#0b8fc4","#ffcf3f","#ff6b6b","#4cd08a","#111113","#fbfaf7"],w=document.createElement("div");w.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden";document.body.appendChild(w);
for(let i=0;i<120;i++){const p=document.createElement("i"),s=6+Math.random()*7;p.style.cssText=`position:absolute;left:${Math.random()*100}vw;top:-20px;width:${s}px;height:${s*.5}px;background:${C[i%C.length]};border-radius:2px`;w.appendChild(p);
p.animate([{transform:`translate(0,0) rotate(0)`},{transform:`translate(${(Math.random()-.5)*30}vw,110vh) rotate(${Math.random()*1080}deg)`}],{duration:1800+Math.random()*1500,delay:Math.random()*400,easing:"cubic-bezier(.2,.6,.4,1)",fill:"forwards"})}
setTimeout(()=>w.remove(),4000)};
