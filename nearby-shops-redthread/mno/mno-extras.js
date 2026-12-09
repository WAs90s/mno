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
