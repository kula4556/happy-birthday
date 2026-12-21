/* ===== EDIT ME: everything personal lives in this block ===== */
const C = {
  name: "Kasia (ກ້າເຊ້ຍ)", // ← the name of the birthday person
  sender: "Kula",
  birthday: "2026-12-23T00:00:00", // local time, YYYY-MM-DDTHH:MM:SS
  youtubeId: "OYPiXBIgvJ8", // ← the part after v= in your song’s YouTube link
  compliments: ["ສວຍງາມ", "ໃຈດີ", "ພິເສດ", "ໜ້າຮັກ", "ເກັ່ງ"],
  letter: [
    "Happy birthday ເດີກ້າເຊ້ຍ 15 ປີແຍ້ວ, ຂ້ອຍຢາກຂໍໃຫ້ປີນີ້ເປັນປີທີ່ເຈົ້າມີຄວາມສຸກ, ສຸຂະພາບແຂງແຮງ, ໂລກໄພໄຂ້ເຈັບກໍ່ບໍ່ຕ້ອງມີ, ເຮັດສິ່ງໃດກໍ່ຂໍໃຫ້ປະສົບຜົນສຳເລັດຕາມຄວາມຝັນຂອງຕົນເອງບໍ່ວ່າຈະເປັນການໄດ້ໄປຮຽນຢູ່ປະເທດຈີນ, ໄດ້ເປັນທະນາຍຄວາມໃນອະນາຄົດ ແລະ ເປັນຄວາມພາກພູມໃຈຂອງພໍ່ແມ່.",
  ],
  photos: [
    // src: a data: URI or a URL you host yourself; leave "" for a placeholder
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.09.52.jpeg",
      caption: "09/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.09.52 (1).jpeg",
      caption: "09/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.09.52 (2).jpeg",
      caption: "09/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.38.55.jpeg",
      caption: "10/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.38.55 (1).jpeg",
      caption: "10/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.38.55 (2).jpeg",
      caption: "10/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.06.30.jpeg",
      caption: "11/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.06.27.jpeg",
      caption: "11/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-20 at 15.06.31.jpeg",
      caption: "11/12/2026",
    },
    {
      src: "Images/Image.jpeg",
      caption: "19/12/2026",
    },
    {
      src: "Images/WhatsApp Image 2026-12-19 at 21.17.58 1.jpeg",
      caption: "19/12/2026",
    },
    {
      src: "Images/Images.jpeg",
      caption: "19/12/2026",
    },
  ],
  giftMessage:
    "ຂ້ອຍຮູ້ສຶກດີໃຈທີ່ໄດ້ຮູ້ຈັກເຈົ້າ ແລະ ຢາກເປັນໝູ່ຜູ້ໜື່ງທີ່ໄດ້ເປັນສ່ວນຮ່ວມໃນຄວາມຝັນຂອງເຈົ້າ. ຂ້ອຍຈື່ງໄດ້ສ້າງເວັບໄຊນ້ອຍໆນີ້ໃຫ້ເຈົ້າ ເຖີງມັນຈະເປັນສິ່ງນ້ອຍໆ ແຕ່ ຢາກບອກໃຫ້ຮູ້ວ່າມັນມາຈາກຄວາມພະຍາຍາມຂອງຂ້ອຍ ທີ່ຢາກຈະສ້າງໃຫ້ເຈົ້າຮູ້ວ່າ ຂ້ອຍຢາກຢູ່ຈຸດນີ້ສະໜັບສະໜູນເຈົ້າ.",
  surprise: "ຢາກເປັນຜູ້ໜື່ງໄດ້ສະໜັບສະໜູນເຈົ້າໃນທຸກໆວັນ.",
  finalWishes:
    "ຂໍໃຫ້ປີນີ້ຄົນເກັ່ງເຕັມໄປດ້ວຍຄວາມສຸກ,ຮອຍຍີ້ມ ແລະ ໂຊກດີຕະຫຼອດໄປ.",
  finalNote: "Happy birthday Kasia (ກ້າເຊ້ຍ). I always be here with you .",
};
/* ===== end of config ===== */
const $ = (i) => document.getElementById(i),
  $$ = (s) => [...document.querySelectorAll(s)],
  RM = matchMedia("(prefers-reduced-motion:reduce)").matches,
  esc = (s) => String(s).replace(/[&<>"]/g, (c) => "&#" + c.charCodeAt() + ";"),
  pick = (a) => a[(Math.random() * a.length) | 0],
  view = (e) =>
    e.scrollIntoView({
      behavior: RM ? "auto" : "smooth",
      block: "center",
    });
document.title = "Happy Birthday, " + C.name + "! 🎂";
$$("[data-name]").forEach((e) => (e.textContent = C.name));
$$(".hero>*").forEach((e, i) => (e.style.animationDelay = i * 0.12 + "s"));
$("chips").innerHTML = C.compliments
  .map((w, i) => `<li style="animation-delay:${i * 0.35}s">${esc(w)}</li>`)
  .join("");
$("paper").innerHTML =
  `<p>Dear ${esc(C.name)},</p>` +
  C.letter.map((p) => `<p>${esc(p)}</p>`).join("") +
  `<p class="sg">With all my love,<br>${esc(C.sender)}</p><i class="hr" data-lucide="heart">♥</i>`;
$$("#paper p").forEach((p, i) => (p.style.animationDelay = i * 0.6 + "s"));
$("fw").textContent = C.finalWishes;
const ph = (i) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${330 + i * 14} 85% 90%)"/><stop offset="1" stop-color="hsl(${270 + i * 10} 80% 86%)"/></linearGradient></defs><rect width="400" height="500" fill="url(#g)"/><text x="200" y="270" font-size="90" text-anchor="middle" fill="#fff" fill-opacity=".85">♡</text><text x="200" y="330" font-size="22" text-anchor="middle" fill="#b0608a" font-family="sans-serif">Photo ${i + 1}</text></svg>`,
  );
$("gr").innerHTML = C.photos
  .map(
    (p, i) =>
      `<figure class="rv"><button class="ph" data-i="${i}" style="--r:${[-2, 1.5, -1, 2, -1.5, 1][i % 6]}deg" aria-label="Enlarge photo ${i + 1}"><span class="im"><img src="${esc(p.src || ph(i))}" alt="${esc(p.caption || "Memory " + (i + 1))}" loading="lazy"></span><span class="cp">${esc(p.caption || "")}</span></button></figure>`,
  )
  .join("");
addEventListener("load", () => window.lucide && lucide.createIcons());

/* scroll reveal */
const io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (entries) =>
          entries.forEach(({ isIntersecting, target }) => {
            target.classList.toggle("in", isIntersecting);
          }),
        { threshold: 0.15 },
      )
    : 0;
$$(".sc").forEach((e) => e.classList.add("rv"));
$$(".rv").forEach((e) => (io ? io.observe(e) : e.classList.add("in")));

/* ambient hearts, petals, stars */
let live = 0;
function drift(c, k) {
  if (live > 24) return;
  live++;
  const s = document.createElement("span");
  s.className = k;
  s.textContent = c;
  s.style.cssText = `left:${Math.random() * 100}%;font-size:${12 + Math.random() * 18}px;animation-duration:${9 + Math.random() * 8}s`;
  s.onanimationend = () => {
    s.remove();
    live--;
  };
  $("fx").append(s);
}
for (let i = 0; i < 34; i++) {
  const s = document.createElement("i");
  s.className = "st";
  s.textContent = "✦";
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;font-size:${6 + Math.random() * 10}px;animation-delay:${Math.random() * 3}s`;
  $("fx").append(s);
}
if (!RM) {
  setInterval(() => drift("♥", "up"), 1500);
  setInterval(() => drift("", "dn pt"), 1700);
}
function burst(x, y) {
  if (RM) return;
  for (let i = 0; i < 22; i++) {
    const s = document.createElement("span"),
      a = Math.random() * 6.28,
      r = 90 + Math.random() * 190;
    s.className = "fly";
    s.textContent = pick(["♥", "✦", "♡", "★"]);
    s.style.cssText = `left:${x}px;top:${y}px;color:${pick(["#ff8fbd", "#c7a6ff", "#ffd36e"])};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 60}px`;
    s.onanimationend = () => s.remove();
    $("fx").append(s);
  }
}

/* confetti */
const cv = $("cf"),
  cx = cv.getContext("2d");
let ps = [],
  raf = 0;
const rs = () => {
  cv.width = innerWidth;
  cv.height = innerHeight;
};
rs();
addEventListener("resize", rs);
function confetti(n = 140, x = 0.5, y = 0.55) {
  if (RM) n = Math.min(n, 30);
  const col = [
    "#f9a8c9",
    "#ffd6e8",
    "#c9b1ff",
    "#ffe9a8",
    "#ffffff",
    "#ff8fbd",
  ];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 9.28,
      v = 4 + Math.random() * 9;
    ps.push({
      x: x * cv.width,
      y: y * cv.height,
      vx: Math.cos(a) * v,
      vy: Math.sin(a) * v - 6,
      s: 5 + Math.random() * 6,
      r: Math.random() * 6,
      vr: (Math.random() - 0.5) * 0.3,
      c: col[i % 6],
    });
  }
  if (!raf) raf = requestAnimationFrame(loop);
}
function loop() {
  cx.clearRect(0, 0, cv.width, cv.height);
  ps = ps.filter((p) => p.y < cv.height + 20);
  for (const p of ps) {
    p.vy += 0.25;
    p.vx *= 0.99;
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.vr;
    cx.save();
    cx.translate(p.x, p.y);
    cx.rotate(p.r);
    cx.fillStyle = p.c;
    cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * 0.6);
    cx.restore();
  }
  raf = ps.length ? requestAnimationFrame(loop) : 0;
}

/* typing */
function type(el, t, cb) {
  if (RM) {
    el.textContent = t;
    cb && cb();
    return;
  }
  el.textContent = "";
  el.classList.add("ty");
  let i = 0;
  (function s() {
    el.textContent = t.slice(0, ++i);
    if (i < t.length) setTimeout(s, 34);
    else {
      el.classList.remove("ty");
      cb && cb();
    }
  })();
}

/* flow */
function show(id) {
  const e = $(id);
  e.hidden = false;
  requestAnimationFrame(() =>
    e.scrollIntoView({ behavior: RM ? "auto" : "smooth" }),
  );
}
$("ob").onclick = () => {
  ["count", "letter", "gal", "gift"].forEach((i) => ($(i).hidden = false));
  show("count");
  confetti(70, 0.5, 0.45);
};

/* countdown */
const T = new Date(C.birthday).getTime();
let done = 0;
function tick() {
  const d = isNaN(T) ? 0 : Math.max(0, T - Date.now()),
    v = [d / 864e5, (d / 36e5) % 24, (d / 6e4) % 60, (d / 1e3) % 60].map((x) =>
      String(Math.floor(x)).padStart(2, "0"),
    );
  v.forEach((s, i) => {
    const e = $("u" + i);
    if (e.textContent !== s) {
      e.textContent = s;
      e.classList.remove("tk");
      void e.offsetWidth;
      e.classList.add("tk");
    }
  });
  if (!d) {
    $("cdm").hidden = false;
    if (!done && !$("count").hidden) {
      done = 1;
      confetti(180);
    }
  }
}
tick();
setInterval(tick, 1e3);

/* letter */
$("env").onclick = function () {
  if (this.classList.contains("open")) return;
  this.classList.add("open");
  this.setAttribute("aria-expanded", "true");
  setTimeout(
    () => {
      $("ev").hidden = true;
      const p = $("paper");
      p.hidden = false;
      p.classList.add("in");
      view(p);
    },
    RM ? 0 : 1700,
  );
};

/* gallery + lightbox */
let cur = 0,
  opener;
const N = () => C.photos.length;
function showLb(i) {
  cur = (i + N()) % N();
  const im = $$(".ph img")[cur];
  $("li").src = im.src;
  $("li").alt = im.alt;
  $("lt").textContent = C.photos[cur].caption || "";
  $("lbx").hidden = false;
  $("lc").focus();
}
const closeLb = () => {
  $("lbx").hidden = true;
  opener && opener.focus();
};
$("gr").onclick = (e) => {
  const b = e.target.closest(".ph");
  if (b) {
    opener = b;
    showLb(+b.dataset.i);
  }
};
$("lc").onclick = closeLb;
$("l0").onclick = () => showLb(cur - 1);
$("l1").onclick = () => showLb(cur + 1);
$("lbx").onclick = (e) => {
  if (e.target.id === "lbx") closeLb();
};
addEventListener("keydown", (e) => {
  if ($("lbx").hidden) return;
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") showLb(cur - 1);
  if (e.key === "ArrowRight") showLb(cur + 1);
});

/* gift */
function openGift() {
  const g = $("gift");
  if (g.classList.contains("open")) return;
  g.classList.add("open");
  $("og").hidden = true;
  const r = $("gb").getBoundingClientRect(),
    x = r.left + r.width / 2,
    y = r.top + r.height / 2;
  confetti(160, x / innerWidth, y / innerHeight);
  setTimeout(() => confetti(120, 0.5, 0.4), 350);
  burst(x, y);
  setTimeout(
    () => {
      const m = $("msg");
      m.hidden = false;
      view(m);
      type(m, C.giftMessage, () => {
        $("sp").textContent = C.surprise;
        $("sur").hidden = false;
        view($("sur"));
        burst(innerWidth / 2, innerHeight * 0.6);
        confetti(100, 0.5, 0.7);
      });
    },
    RM ? 0 : 900,
  );
}
$("og").onclick = $("gb").onclick = openGift;

/* finale + replay */
let fz;
function finale() {
  confetti(200);
  setTimeout(() => confetti(160, 0.2, 0.6), 400);
  setTimeout(() => confetti(160, 0.8, 0.6), 700);
  if (!RM)
    for (let i = 0; i < 14; i++) setTimeout(() => drift("♥", "up"), i * 120);
  type($("fn"), C.finalNote);
  clearInterval(fz);
  fz = setInterval(
    () => $("fin").hidden || confetti(40, Math.random(), 0.2),
    3200,
  );
}
$("cont").onclick = () => {
  show("fin");
  setTimeout(finale, 700);
};
$("again").onclick = () => {
  clearInterval(fz);
  done = 0;
  ["count", "letter", "gal", "gift", "fin"].forEach(
    (i) => ($(i).hidden = true),
  );
  $("ev").hidden = false;
  $("env").classList.remove("open");
  $("env").setAttribute("aria-expanded", "false");
  $("paper").hidden = true;
  $("paper").classList.remove("in");
  $("gift").classList.remove("open");
  $("og").hidden = false;
  ["msg", "sur"].forEach((i) => ($(i).hidden = true));
  $("fn").textContent = "";
  $$(".rv").forEach((e) => e.classList.remove("in"));
  scrollTo({ top: 0, behavior: RM ? "auto" : "smooth" });
};

/* music: YouTube iframe driven through its postMessage API */
const yt = $("yt"),
  vol = $("vol");
let ready = 0,
  want = 0,
  on = 0,
  tm;
yt.src =
  "https://www.youtube.com/embed/" +
  encodeURIComponent(C.youtubeId) +
  "?enablejsapi=1&controls=0&playsinline=1&loop=1&playlist=" +
  encodeURIComponent(C.youtubeId);
const post = (o) =>
    yt.contentWindow && yt.contentWindow.postMessage(JSON.stringify(o), "*"),
  cmd = (f, a) => post({ event: "command", func: f, args: a || [] });
yt.onload = () => {
  const h = setInterval(
    () =>
      ready
        ? clearInterval(h)
        : post({ event: "listening", id: 1, channel: "widget" }),
    400,
  );
  setTimeout(() => clearInterval(h), 15e3);
};
function ui(x) {
  on = x;
  $("mp").classList.toggle("on", !!x);
  $("pb").setAttribute("aria-label", x ? "ປີດເພງ" : "ເປີດເພງ");
  $("ms").textContent = x ? "ເພງກຳລັງເປີດ ♫" : "ເພງຖືກປີດ ♫";
  $("hm").textContent = x ? "ປີດເພງ ♫" : "ເປີດເພງ ♫";
}
addEventListener("message", (e) => {
  if (e.source !== yt.contentWindow) return;
  let d;
  try {
    d = JSON.parse(e.data);
  } catch (_) {
    return;
  }
  if (!ready && (d.event === "onReady" || d.event === "initialDelivery")) {
    ready = 1;
    cmd("setVolume", [+vol.value]);
    want && cmd("playVideo");
  }
  const s = d.event === "onStateChange" ? d.info : d.info && d.info.playerState;
  if (s === 0 || s === 1 || s === 2) ui(s === 1);
});
function setMusic(x) {
  ui(x);
  want = x;
  clearTimeout(tm);
  if (x) {
    ready && cmd("playVideo");
    tm = setTimeout(() => {
      if (!ready && on) {
        ui(0);
        $("ms").innerHTML =
          `Couldn’t load — <a href="https://www.youtube.com/watch?v=${encodeURIComponent(C.youtubeId)}" target="_blank" rel="noopener">open on YouTube</a>`;
      }
    }, 9e3);
  } else cmd("pauseVideo");
}
$("pb").onclick = $("hm").onclick = () => setMusic(!on);
vol.oninput = () => cmd("setVolume", [+vol.value]);
document.addEventListener(
  "click",
  () => {
    if (!want) setMusic(true);
  },
  { once: true },
);
