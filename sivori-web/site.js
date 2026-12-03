{

{
const $ = s => document.querySelector(s);
const EX = [
  {img: 'expo-lenguaviaje.jpg', sala: 'Sala B', t: 'Lenguaviaje', by: 'Augusto de Campos', d: '29/09 – 05/10/2025', alt: 'Sala con poemas visuales de Augusto de Campos en las paredes y una persona caminando'},
  {img: 'expo-verso.jpg', sala: 'Sala A', t: 'Verso y reverso', by: 'Rodrigo Vergara', d: '26/07 – 26/10/2025', alt: 'Título de la exposición Verso y reverso en letras doradas sobre una pared violeta'},
  {img: 'expo-punado.jpg', sala: 'Próximamente', soon: 1, t: 'Un puñado de tierra', by: 'Andrés Paredes', d: 'Próxima exposición', alt: 'Instalación de Andrés Paredes con formaciones blancas y rosadas dentro de una cueva iluminada'}
];
if ($('#rail')) { $('#rail').innerHTML = EX.map(e => `<a class="card" href="#"><div class="ph px"><span class="tag${e.soon ? ' soon' : ''}">${e.sala}</span><img src="img/${e.img}" alt="${e.alt}" loading="lazy"></div><span class="meta">${e.d}</span><h3>${e.t}</h3><p>Por ${e.by}</p></a>`).join('');
const rail = $('#rail'), step = () => rail.firstElementChild.getBoundingClientRect().width + 24;
const upd = () => { $('.rail-ctl').style.visibility = rail.scrollWidth > rail.clientWidth + 8 ? 'visible' : 'hidden'; $('#rPrev').disabled = rail.scrollLeft < 8; $('#rNext').disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
$('#rPrev').onclick = () => rail.scrollBy({left: -step(), behavior: 'smooth'});
$('#rNext').onclick = () => rail.scrollBy({left: step(), behavior: 'smooth'});
rail.addEventListener('scroll', upd, {passive: true}); rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') $('#rNext').click(); if (e.key === 'ArrowLeft') $('#rPrev').click(); });
new ResizeObserver(upd).observe(rail); }

const EV = [
  {h: '15:00', k: 'Charla', t: 'Damián Novelino', p: 'Damián comparte técnicas, decisiones y caminos del oficio, y nos acerca al detrás de escena de su práctica artística.', img: 'agenda-novelino.jpg', c: '#66b5e9', alt: 'Damián Novelino conversando con tres personas en una sala del museo'},
  {h: '15:45', k: 'Taller', t: 'Viva Estampa', p: 'Un taller para explorar el universo de la estampa, jugando con color, textura y experimentación.', img: 'agenda-estampa.jpg', c: '#ffd21a', alt: 'Participante pintando sobre una matriz de serigrafía en el taller'},
  {h: '18:30', k: 'Charla', t: 'Adriana Sibio', p: 'Un encuentro para recorrer su obra y su forma de pensar el hacer artístico, entre gestos, texturas y sentidos compartidos.', img: 'agenda-sibio.jpg', c: '#66b5e9', alt: 'Adriana Sibio junto a un grupo de artistas en una sala de exposición'}
];
if ($('#evs')) { const drawEv = f => { const L = EV.filter(e => f === 'all' || e.k === f);
  $('#evs').innerHTML = L.length ? L.map(e => `<article class="ev"><div class="ev-t"><time>${e.h}</time></div><div><span class="ev-k${e.k === 'Taller' ? ' t' : ''}">${e.k}</span><h3>${e.t}</h3><p>${e.p}</p><a class="lnk" href="#">${e.k === 'Taller' ? 'Inscribirme' : 'Ver detalle'}<span class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> ${e.t}</span></a></div><div class="ph" style="--c:${e.c}"><img src="img/${e.img}" alt="${e.alt}" loading="lazy"></div></article>`).join('')
    : `<p class="empty">No hay ${f === 'Visita' ? 'visitas guiadas' : 'actividades de este tipo'} para este día. <a href="#">Ver la agenda completa</a></p>`; };
document.querySelectorAll('.chip[data-f]').forEach(b => b.onclick = () => { document.querySelectorAll('.chip[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b)); drawEv(b.dataset.f); });
drawEv('all'); }

// opening hours with Buenos Aires time
const HR = [['Domingo', 11, 20], ['Lunes', 11, 19], ['Martes', 0, 0], ['Miércoles', 11, 19], ['Jueves', 11, 19], ['Viernes', 11, 19], ['Sábado', 11, 20]];
const now = new Date(new Date().toLocaleString('en-US', {timeZone: 'America/Argentina/Buenos_Aires'})), d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
const order = [1, 2, 3, 4, 5, 6, 0];
if ($('#hours')) $('#hours tbody').innerHTML = order.map(i => `<tr class="${i === d ? 'today' : ''}${HR[i][1] ? '' : ' closed'}"><td>${HR[i][0]}${i === d ? ' (hoy)' : ''}</td><td>${HR[i][1] ? `${HR[i][1]} a ${HR[i][2]} h` : 'Cerrado'}</td></tr>`).join('');
const [, o, c] = HR[d]; let st, sx;
if (o && h >= o && h < c) { st = '<span class="dot"></span>Abierto ahora'; sx = `Hasta las ${c} h`; }
else { let n = d, add = 0; if (o && h < o) { sx = `Abre hoy a las ${o} h`; } else { do { n = (n + 1) % 7; add++; } while (!HR[n][1]); sx = `Abre ${add === 1 ? 'mañana' : 'el ' + HR[n][0].toLowerCase()} a las ${HR[n][1]} h`; } st = `<span class="dot off"></span>${d === 2 ? 'Cerrado hoy' : 'Cerrado ahora'}`; }
if ($('#st')) { $('#st').innerHTML = st; $('#stx').textContent = sx; }
if (d === 3 && $('#pr')) $('#pr').textContent = 'Hoy la entrada es gratis';

// pixel field for Sívori Digital
const K = ['#ff6ef2', '#0a1f8c', '#4cec1c', '#ffffff', 'transparent'];
let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
if ($('#pix')) $('#pix').innerHTML = Array.from({length: 108}, (_, i) => { const x = i % 12, y = (i / 12) | 0, w = r() + (x + y) / 30; const k = w > 1.05 ? K[0] : w > .85 ? K[1] : w > .72 ? K[2] : w > .66 ? K[3] : K[4]; return `<i style="--k:${k};--d:${x + y * 2}"></i>`; }).join('');

// reveal + header + menu + search + newsletter
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add(e.target.classList.contains('dig') ? 'run' : 'in'); io.unobserve(e.target); } }), {threshold: .2});
document.querySelectorAll('.reveal, .dig').forEach(el => io.observe(el));
const hd = $('#hd'); addEventListener('scroll', () => hd.classList.toggle('sc', scrollY > 8), {passive: true});
const mb = $('#mBtn'), mn = $('#mnav');
const setM = o => { mn.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); document.body.style.overflow = o ? 'hidden' : ''; };
mb.onclick = () => setM(!mn.classList.contains('open')); mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setM(false)));
const sr = $('#srch'); $('#sOpen').onclick = () => { sr.classList.add('open'); $('#q').focus(); };
sr.addEventListener('click', e => { if (e.target === sr || e.target.closest('a')) sr.classList.remove('open'); });
addEventListener('keydown', e => { if (e.key === 'Escape') { sr.classList.remove('open'); setM(false); } });
$('#nl').addEventListener('submit', e => { e.preventDefault(); const v = $('#em').value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v), m = $('#nlMsg');
  m.textContent = ok ? '¡Listo! Te vamos a escribir con las próximas novedades.' : 'Revisá el email: parece que falta algo (por ejemplo, nombre@correo.com).';
  $('#em').setAttribute('aria-invalid', !ok); if (ok) $('#em').value = ''; });
const secs = [...document.querySelectorAll('main section[id]')], nl = document.querySelectorAll('.nav a[href^="index.html#"]');
const so = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) nl.forEach(a => a.toggleAttribute('aria-current', a.getAttribute('href') === 'index.html#' + e.target.id)); }), {rootMargin: '-45% 0px -50% 0px'});
if (document.body.dataset.page === 'home') secs.forEach(x => so.observe(x));
}

}
