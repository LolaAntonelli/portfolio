{
const $ = s => document.querySelector(s);
document.querySelectorAll('svg[data-fit]').forEach(s => { try { const b = s.firstElementChild.getBBox(); const p = Math.max(b.width, b.height) * .06; s.setAttribute('viewBox', `${b.x - p} ${b.y - p} ${b.width + 2 * p} ${b.height + 2 * p}`); } catch (e) {} });
const hd = $('#hd'); addEventListener('scroll', () => hd.classList.toggle('sc', scrollY > 8), {passive: true});
const mb = $('#mBtn'), mn = $('#mnav'), setM = o => { mn.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); document.body.style.overflow = o ? 'hidden' : ''; };
mb.onclick = () => setM(!mn.classList.contains('open')); mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setM(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setM(false); });
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .15});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
$('#nl').addEventListener('submit', e => { e.preventDefault(); const v = $('#em').value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  $('#nlMsg').textContent = ok ? '¡Gracias! Te vamos a escribir con las flores de cada temporada.' : 'Revisá el email (por ejemplo, nombre@correo.com).'; $('#em').setAttribute('aria-invalid', !ok); if (ok) $('#em').value = ''; });
const sw = $('#swap'); if (sw && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const W = ['detalle', 'persona', 'emoción']; let i = 0; setInterval(() => { sw.classList.add('out'); setTimeout(() => { i = (i + 1) % W.length; sw.textContent = W[i]; sw.classList.remove('out'); }, 350); }, 2600); }
}