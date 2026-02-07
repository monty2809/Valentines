const s1 = document.getElementById("s1");
const s2 = document.getElementById("s2");
const s3 = document.getElementById("s3");

const openBtn = document.getElementById("open");
const yesBtn  = document.getElementById("yes");
const noBtn   = document.getElementById("no");
const arena   = document.getElementById("arena");

let dodges = 0;

function show(screen) {
  s1.classList.remove("show");
  s2.classList.remove("show");
  s3.classList.remove("show");
  screen.classList.add("show");
}

function moveNoAndGrowYes() {
  const a = arena.getBoundingClientRect();
  const n = noBtn.getBoundingClientRect();
  const pad = 8;

  const maxX = Math.max(a.width - n.width - pad, pad);
  const maxY = Math.max(a.height - n.height - pad, pad);

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top  = y + "px";

  dodges++;
  const scale = Math.min(1 + dodges * 0.18, 3);
  yesBtn.style.transform = "scale(" + scale + ")";
}

openBtn.onclick = function () {
  show(s2);
  setTimeout(moveNoAndGrowYes, 0);
};

yesBtn.onclick = function () {
  show(s3);
};

noBtn.onmouseenter = moveNoAndGrowYes;

noBtn.ontouchstart = function (e) {
  e.preventDefault();
  moveNoAndGrowYes();
};

noBtn.onclick = function (e) {
  e.preventDefault();
  moveNoAndGrowYes();
};