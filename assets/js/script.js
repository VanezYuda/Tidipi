// Memuat navbar.html secara otomatis ke elemen #navbar-placeholder
document.addEventListener('DOMContentLoaded', () => {
  fetch('navbar.html')
    .then(response => response.text())
    .then(data => {
      document.getElementById('navbar-placeholder').innerHTML = data;
    })
    .catch(err => console.error('Gagal memuat navbar:', err));
});

// Canvas Setup
const canvas = document.getElementById('exploded-canvas');
const ctx = canvas.getContext('2d');
const wrapper = document.getElementById('canvas-wrapper');

let isHovered = false;
let animProgress = 0; // 0 = Menyatu, 1 = Exploded

const cx = 220;
const cy = 150;

wrapper.addEventListener('mouseenter', () => { isHovered = true; });
wrapper.addEventListener('mouseleave', () => { isHovered = false; });

function drawIsoBox(x, y, w, h, depth, colors) {
  ctx.save();
  ctx.translate(x, y);

  const angle = Math.PI / 6;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);

  // Sisi Atas
  ctx.beginPath();
  ctx.moveTo(0, -depth);
  ctx.lineTo(w * cos, -depth - w * sin);
  ctx.lineTo((w - h) * cos, -depth - (w + h) * sin);
  ctx.lineTo(-h * cos, -depth - h * sin);
  ctx.closePath();
  ctx.fillStyle = colors.top;
  ctx.fill();
  ctx.strokeStyle = '#D1A32A';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Sisi Kiri
  ctx.beginPath();
  ctx.moveTo(-h * cos, -depth - h * sin);
  ctx.lineTo((w - h) * cos, -depth - (w + h) * sin);
  ctx.lineTo((w - h) * cos, - (w + h) * sin);
  ctx.lineTo(-h * cos, - h * sin);
  ctx.closePath();
  ctx.fillStyle = colors.left;
  ctx.fill();

  // Sisi Kanan
  ctx.beginPath();
  ctx.moveTo(0, -depth);
  ctx.lineTo((w - h) * cos, -depth - (w + h) * sin);
  ctx.lineTo((w - h) * cos, - (w + h) * sin);
  ctx.lineTo(0, 0);
  ctx.closePath();
  ctx.fillStyle = colors.right;
  ctx.fill();

  ctx.restore();
}

function render() {
  const target = isHovered ? 1 : 0;
  animProgress += (target - animProgress) * 0.08;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Bayangan Utama
  const shadowY = 280;
  const shadowScale = 1 - animProgress * 0.25;
  ctx.beginPath();
  ctx.ellipse(cx, shadowY, 130 * shadowScale, 20 * shadowScale, 0, 0, Math.PI * 2);
  const grad = ctx.createRadialGradient(cx, shadowY, 0, cx, shadowY, 130 * shadowScale);
  grad.addColorStop(0, 'rgba(0,0,0,0.35)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fill();

  // Jarak animasi per komponen (Explosion offsets)
  const offTop = animProgress * 48;      
  const offMid = animProgress * 16;      
  const offBot = animProgress * -28;     
  const offProp = animProgress * -46;    
  const offTail = animProgress * 42;     
  const offLegs = animProgress * -24;    

  // Plat Bawah
  drawIsoBox(cx - 30, cy + 20 - offBot, 100, 70, 15, {
    top: '#F4D03F',
    left: '#D4AC0D',
    right: '#B7950B'
  });

  // Pin Kaki
  const pinY = cy + 45 - offLegs;
  ctx.fillStyle = '#00B4DB';
  ctx.beginPath();
  ctx.ellipse(cx - 50, pinY, 7, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 40, pinY, 7, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Layer Tengah PCB
  drawIsoBox(cx - 30, cy - offMid, 95, 65, 8, {
    top: '#E67E22',
    left: '#CA6F1E',
    right: '#27AE60'
  });

  // Titik Detail Red/Orange
  ctx.fillStyle = '#E74C3C';
  ctx.beginPath();
  ctx.arc(cx - 10, cy - 10 - offMid, 4, 0, Math.PI * 2);
  ctx.arc(cx + 15, cy - 20 - offMid, 3, 0, Math.PI * 2);
  ctx.fill();

  // Plat Atas
  drawIsoBox(cx - 30, cy - 25 - offTop, 100, 70, 12, {
    top: '#F1C40F',
    left: '#F39C12',
    right: '#D68910'
  });

  // Unit Baling-Baling (Depan Kiri)
  const propX = cx - 85 - offProp;
  const propY = cy + 5 - offProp * 0.3;

  ctx.fillStyle = '#E67E22';
  ctx.beginPath();
  ctx.arc(propX, propY, 16, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#00B4DB';
  ctx.beginPath();
  ctx.ellipse(propX - 6, propY - 18, 5, 14, -Math.PI / 6, 0, Math.PI * 2);
  ctx.ellipse(propX + 6, propY + 18, 5, 14, -Math.PI / 6, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#D35400';
  ctx.beginPath();
  ctx.arc(propX, propY, 6, 0, Math.PI * 2);
  ctx.fill();

  // Ekor Pesawat (Belakang Kanan)
  const tailX = cx + 80 + offTail;
  const tailY = cy - 40 - offTail * 0.4;

  ctx.fillStyle = '#8E44AD';
  ctx.beginPath();
  ctx.moveTo(tailX, tailY);
  ctx.lineTo(tailX + 22, tailY - 35);
  ctx.lineTo(tailX + 35, tailY - 15);
  ctx.lineTo(tailX + 15, tailY + 15);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#732D91';
  ctx.beginPath();
  ctx.moveTo(tailX + 15, tailY + 15);
  ctx.lineTo(tailX + 35, tailY - 15);
  ctx.lineTo(tailX + 30, tailY + 5);
  ctx.closePath();
  ctx.fill();

  requestAnimationFrame(render);
}

render();