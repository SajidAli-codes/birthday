// ===== EDIT ONLY THIS PART =====
const HER_NAME = "Khushi";
const MY_NAME = "Sajid";
const MEMORIES = [  // put your pictures in a "photos" folder
  ["photos/first.jpg", "The day we first met"],
  ["photos/happy.jpg", "That smile I can't forget"],
  ["photos/time.jpg", "Our favourite day together"],
  ["photos/many.png", "Many more to come"]
];
const MEMORY_VIDEO = ["vedio/our-memory.mp4", "A little moment I want to keep forever ♥"]; // put your video in the vedio folder
const WISHES = [
  "May this year be as gentle and beautiful as your heart.",
  "May every dream you whisper find its way to you.",
  "May you laugh so much that your cheeks hurt.",
  "And may I be beside you for every birthday after this one."
];
const REASONS = [
  "The way you smile makes my whole day better.",
  "You listen to me, even when I make no sense.",
  "You believe in me when I forget to.",
  "Your kindness, especially when nobody is watching.",
  "With you, ordinary moments feel like home."
];
const LETTER = `My dearest ${HER_NAME},

Happy birthday. Today the world got its most beautiful gift, and somehow I got lucky enough to know her.

Thank you for your patience, your laughter and the warmth you bring into my life. I may not always find the right words, so I built you this instead.

I choose you, today and every day.

Forever yours,
${MY_NAME}`;
// ===== END OF EDITING =====

const $ = id => document.getElementById(id);
const herPhoto = new Image();
herPhoto.onload = () => { $("her").textContent = ""; $("her").style.backgroundImage = 'url("photos/background.jpeg")'; };
herPhoto.src = "photos/background.jpeg";
$("title").setAttribute("aria-label", `Happy Birthday My Love, ${HER_NAME}`);
let n = 0;
`Happy Birthday My Love ${HER_NAME} ♥`.split(" ").forEach(word => {
  const w = document.createElement("span");
  w.className = "word";
  w.setAttribute("aria-hidden", "true");
  [...word].forEach(ch => {
    const l = document.createElement("span");
    l.className = ch === "♥" ? "beat" : "letter3d";
    l.textContent = ch;
    l.style.animationDelay = n++ * 0.09 + "s";
    w.append(l);
  });
  $("title").append(w, " ");
});
$("text").textContent = LETTER;
WISHES.forEach(w => { const p = document.createElement("p"); p.className = "wish"; p.textContent = w; $("list").append(p); });
MEMORIES.forEach(([src, caption]) => {
  const f = document.createElement("figure"), d = document.createElement("div"), c = document.createElement("figcaption");
  d.className = "photo"; d.textContent = "♥"; c.textContent = caption;
  const img = new Image();
  img.onload = () => { d.textContent = ""; d.style.backgroundImage = `url("${src}")`; };
  img.src = src;
  f.append(d, c); $("grid").append(f);
});
// Add your shared video as another memory card, after the photographs.
const videoCard = document.createElement("figure");
const memoryVideo = document.createElement("video");
memoryVideo.className = "memory-video";
memoryVideo.controls = true;
memoryVideo.playsInline = true;
memoryVideo.preload = "metadata";
const videoSource = document.createElement("source");
videoSource.src = MEMORY_VIDEO[0];
videoSource.type = "video/mp4";
memoryVideo.append(videoSource);
const videoCaption = document.createElement("figcaption");
videoCaption.textContent = MEMORY_VIDEO[1];
const videoHint = document.createElement("p");
videoHint.className = "video-hint";
videoHint.textContent = "▶ A memory, just for us";
videoCard.append(memoryVideo, videoCaption, videoHint);
$("grid").append(videoCard);

function petals(n) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("i");
    p.className = "petal";
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = 4 + Math.random() * 5 + "s";
    p.style.animationDelay = Math.random() * 2 + "s";
    p.onanimationend = () => p.remove();
    document.body.append(p);
  }
}
const SCENES = {
  home: { icon: "🎂", label: `Happy Birthday ${HER_NAME}`, act: "✦ Returning Home ✦" },
  memories: { icon: "📸", label: "Our memories", act: "✦ Act I • Now Playing ✦" },
  wishes: { icon: "🌠", label: "My wishes", act: "✦ Act II • Now Playing ✦" },
  reasons: { icon: "💞", label: "Why I love you?", act: "✦ Act III • Now Playing ✦" },
  letter: { icon: "💌", label: "My letter", act: "✦ Act IV • Now Playing ✦" }
};
let switching = false;
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => {
  const target = b.dataset.go;
  if (switching) return;
  switching = true;

  const hangItem = b.closest(".hang-item");
  if (hangItem) {
    $("menu").classList.add("used");
    hangItem.classList.remove("pulled");
    void hangItem.offsetWidth;
    hangItem.classList.add("pulled");
  }

  const scene = SCENES[target] || SCENES.home;
  const curtain = $("curtain");
  $("curtain-act").textContent = scene.act;
  $("curtain-icon").textContent = scene.icon;
  $("curtain-name").textContent = scene.label;
  curtain.classList.remove("opening");
  void curtain.offsetWidth;
  curtain.classList.add("closing");

  setTimeout(() => {
    const vid = document.querySelector(".memory-video");
    if (vid && target !== "memories") vid.pause();
    document.querySelectorAll("section").forEach(s => s.classList.toggle("on", s.id === target));
    document.querySelectorAll(".hang-item").forEach(el => {
      el.classList.toggle("current", !!el.querySelector(`[data-go="${target}"]`));
    });
    scrollTo(0, 0);
  }, 720);

  setTimeout(() => {
    curtain.classList.remove("closing");
    curtain.classList.add("opening");
    petals(18);
  }, 1300);

  setTimeout(() => {
    curtain.classList.remove("opening");
    if (hangItem) hangItem.classList.remove("pulled");
    switching = false;
  }, 2300);
});
$("blow").onclick = $("flame").onclick = () => {
  if ($("cake").classList.contains("out")) return;
  $("cake").classList.add("out");
  for (let i = 0; i < 14; i++) {
    const puff = document.createElement("div");
    puff.className = "smoke";
    puff.style.animationDelay = i * 0.22 + "s";
    puff.onanimationend = () => puff.remove();
    $("cake").append(puff);
  }
  $("blow").hidden = true;
  $("prompt").textContent = "Your wish is on its way. Now cut your cake, my love.";
  $("cut").hidden = false;
  petals(20);
};
$("cut").onclick = () => {
  $("cut").hidden = true;
  $("prompt").textContent = "Cutting your first slice...";
  const cake = $("cake");
  const tiers = [...cake.querySelectorAll(".tier")];
  const add = (cls) => {
    const d = document.createElement("div");
    d.className = cls;
    cake.append(d);
    return d;
  };
  const copy = (cls) => { const h = add(cls); tiers.forEach(t => h.append(t.cloneNode(true))); return h; };
  copy("half left");
  add("inside");
  copy("half right");
  copy("half slice");
  const knife = add("knife");
  setTimeout(() => { add("line").style.left = "141px"; }, 1200);
  setTimeout(() => { add("line").style.left = "183px"; }, 2800);
  setTimeout(() => {
    knife.remove();
    cake.querySelectorAll(".line").forEach(l => l.remove());
    cake.classList.add("served");
    burst();
  }, 4000);
  tiers.forEach(t => t.remove());
  setTimeout(() => {
    $("prompt").textContent = "Hooray! The first slice is yours.";
  }, 4800);
  setTimeout(() => {
    document.querySelector(".float").classList.add("gone");
    $("her").classList.add("in");
  }, 5400);
  setTimeout(() => {
    document.querySelector(".float").hidden = true;
    $("menu").hidden = false;
    requestAnimationFrame(() => $("menu").classList.add("open"));
    setTimeout(() => $("menu").classList.add("settled"), 1500);
    $("prompt").textContent = "Hooray! Click any hanging button on the right to open it ✨";
  }, 6500);
};
function burst() {
  const flowers = ["🌸", "🌹", "🌺", "🌷", "💐", "✨", "💖"];
  for (let i = 0; i < 60; i++) {
    const b = document.createElement("i");
    b.className = "bloom";
    b.textContent = flowers[i % flowers.length];
    b.style.fontSize = 16 + Math.random() * 24 + "px";
    $("cake").append(b);
    const x = (Math.random() - .5) * 420, y = -80 - Math.random() * 220;
    b.animate([
      { transform: "translate(0,0) scale(.2)", opacity: 1 },
      { transform: `translate(${x}px,${y}px) scale(1.2)`, opacity: 1, offset: .45 },
      { transform: `translate(${x * 1.3}px,${y + 320}px) rotate(360deg)`, opacity: 0 }
    ], { duration: 2400 + Math.random() * 1200, easing: "ease-out", fill: "forwards" })
      .onfinish = () => b.remove();
  }
  petals(60);
}
for (let i = 0; i < 90; i++) {
  const e = document.createElement("i"), heart = i < 18;
  e.className = heart ? "heart" : "star";
  e.style.left = Math.random() * 100 + "%";
  if (heart) {
    e.textContent = "♥";
    e.style.fontSize = 12 + Math.random() * 22 + "px";
    e.style.animationDuration = 9 + Math.random() * 10 + "s";
  } else e.style.top = Math.random() * 100 + "%";
  e.style.animationDelay = -Math.random() * 12 + "s";
  $("bg").append(e);
}
addEventListener("pointermove", e => {
  const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
  $("cake").style.transform = `rotateY(${x * 30}deg) rotateX(${-y * 16}deg)`;
});
let r = 0;
$("next").onclick = () => {
  $("reason").textContent = REASONS[r++ % REASONS.length];
  $("next").textContent = "Tell me another";
  petals(8);
};
