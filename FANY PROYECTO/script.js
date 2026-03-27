// Frases sorpresa
const frases = [
  "Eres mi inspiración.",
  "Tu arte ilumina mi mundo.",
  "Cada palabra tuya es poesía.",
  "Tu sonrisa es mi mejor poema."
];

function mostrarFrase() {
  const random = Math.floor(Math.random() * frases.length);
  alert(frases[random]);
}

// 🎨 Slider interactivo
let indice = 0;

function moverSlide(direccion) {
  const slides = document.querySelector('.slides');
  if (!slides) return;
  const total = slides.children.length;
  indice = (indice + direccion + total) % total;
  slides.style.transform = `translateX(-${indice * 100}%)`;
}

// 🌟 Transición suave entre páginas
document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.add("mostrar");

  const enlaces = document.querySelectorAll("nav a");
  enlaces.forEach(enlace => {
    enlace.addEventListener("click", e => {
      e.preventDefault();
      const destino = enlace.getAttribute("href");
      document.body.classList.remove("mostrar");
      setTimeout(() => {
        window.location.href = destino;
      }, 800);
    });
  });
});

// 🎨 Pinceles artísticos en canvas
const canvas = document.getElementById("pinceles");
if (canvas) {
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  class Pincel {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.tamaño = Math.random() * 3 + 2;
      this.velX = (Math.random() - 0.5) * 2;
      this.velY = (Math.random() - 0.5) * 2;
    }
    dibujar() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.tamaño, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
    mover() {
      this.x += this.velX;
      this.y += this.velY;
      if (this.x < 0 || this.x > canvas.width) this.velX *= -1;
      if (this.y < 0 || this.y > canvas.height) this.velY *= -1;
      this.dibujar();
    }
  }

  const colores = ["#ff6f91", "#ff9671", "#ffc75f", "#f9f871", "#845ec2"];
  const pinceles = [];

  for (let i = 0; i < 100; i++) {
    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height;
    let color = colores[Math.floor(Math.random() * colores.length)];
    pinceles.push(new Pincel(x, y, color));
  }

  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pinceles.forEach(p => p.mover());
    requestAnimationFrame(animar);
  }

  animar();
}