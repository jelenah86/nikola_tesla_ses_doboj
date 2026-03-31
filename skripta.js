// --- Rješenja kviza ---
const rjesenja = {
    'pitanje1': '1856',
    'pitanje2': 'AC',
    'pitanje3': 'NewYork',
    'pitanje4': 'Wardenclyffe',
    'pitanje5': 'Telefon'
};

// Logika kviza
document.querySelectorAll('.pitanje-container').forEach((kartica) => {
    const opcije = kartica.querySelectorAll('input[type="radio"]');
    const poljeZaRezultat = kartica.querySelector('.rezultat');

    opcije.forEach((opcija) => {
        opcija.addEventListener('change', function() {
            const imePitanja = this.name;
            const odabrano = this.value;
            const tacanOdgovor = rjesenja[imePitanja];

            if (odabrano === tacanOdgovor) {
                poljeZaRezultat.textContent = "✅ Tačno!";
                poljeZaRezultat.className = "rezultat tacno";
                kartica.style.borderColor = "#4ade80";
            } else {
                poljeZaRezultat.textContent = "❌ Netačno.";
                poljeZaRezultat.className = "rezultat pogresno";
                kartica.style.borderColor = "#ff6b6b";
            }
        });
    });
});


// --- POZADINA MUNJE (canvas) ---
const canvas = document.getElementById("bgLightning");
const ctx = canvas.getContext("2d");

let W = 0, H = 0, dpr = 1;
let bolts = [];
let flash = 0;

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = Math.floor(W * dpr);
  canvas.height = Math.floor(H * dpr);
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener("resize", resize);
resize();

function makeBolt() {
  const startX = Math.random() * W;
  const startY = -20;
  const segments = 18;
  const step = (H * 0.9) / segments;

  let x = startX;
  let y = startY;
  const pts = [{ x, y }];

  for (let i = 0; i < segments; i++) {
    x += (Math.random() - 0.5) * 60;
    y += step + Math.random() * 15;
    pts.push({ x, y });

    if (Math.random() < 0.18 && i > 5) {
      const branch = [{ x, y }];
      let bx = x, by = y;
      const branchSeg = 6 + Math.floor(Math.random() * 6);
      for (let b = 0; b < branchSeg; b++) {
        bx += (Math.random() - 0.5) * 50;
        by += step * 0.6;
        branch.push({ x: bx, y: by });
      }
      bolts.push({ pts: branch, life: 10 + Math.random() * 8, alpha: 0.55 });
    }
  }

  bolts.push({ pts, life: 14 + Math.random() * 10, alpha: 1 });
  flash = 1;
}

function drawBolt(b) {
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  ctx.lineWidth = 7;
  ctx.strokeStyle = `rgba(120,170,255,${0.18 * b.alpha})`;
  ctx.beginPath();
  ctx.moveTo(b.pts[0].x, b.pts[0].y);
  for (const p of b.pts) ctx.lineTo(p.x, p.y);
  ctx.stroke();

  ctx.lineWidth = 2;
  ctx.strokeStyle = `rgba(235,245,255,${0.95 * b.alpha})`;
  ctx.beginPath();
  ctx.moveTo(b.pts[0].x, b.pts[0].y);
  for (const p of b.pts) ctx.lineTo(p.x, p.y);
  ctx.stroke();
}

function tick() {
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, 0, W, H);

  if (Math.random() < 0.035) makeBolt();

  for (const b of bolts) {
    drawBolt(b);
    b.life -= 1;
    b.alpha *= 0.92;
  }
  bolts = bolts.filter(b => b.life > 0);

  if (flash > 0) {
    ctx.fillStyle = `rgba(120,170,255,${0.10 * flash})`;
    ctx.fillRect(0, 0, W, H);
    flash *= 0.85;
    if (flash < 0.02) flash = 0;
  }

  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);


// --- LIGHTBOX GALERIJA ---

const modal = document.getElementById("slikaModal");
const modalImg = document.getElementById("img01");
const captionText = document.getElementById("naslovSlike");
const closeBtn = document.querySelector("#slikaModal .zatvori");

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(function (img) {
  img.addEventListener("click", function () {
    modal.style.display = "block";
    modalImg.src = this.src;
    captionText.textContent = this.alt || "";
  });
  img.style.cursor = "pointer";
});

closeBtn.addEventListener("click", function () {
  modal.style.display = "none";
});

modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});


// --- DUGME POVRATAK NA VRH ---

let mybutton = document.getElementById("myBtn");

window.onscroll = function() {scrollFunction()};

function scrollFunction() {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    mybutton.style.display = "block";
  } else {
    mybutton.style.display = "none";
  }
}

function topFunction() {
  window.scrollTo({top: 0, behavior: 'smooth'});
}
