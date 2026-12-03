{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const mb = $('#mBtn'), mn = $('#mnav'), sb = $('#sBtn'), sr = $('#srch');
const setM = o => { mn.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Cerrar menú' : 'Abrir menú'); document.body.style.overflow = o ? 'hidden' : ''; };
mb.onclick = () => setM(!mn.classList.contains('open')); mn.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setM(false)));
sb.onclick = () => { const o = !sr.classList.contains('open'); sr.classList.toggle('open', o); sb.setAttribute('aria-expanded', o); if (o) $('#q').focus(); };
addEventListener('keydown', e => { if (e.key === 'Escape') { setM(false); sr.classList.remove('open'); sb.setAttribute('aria-expanded', false); } });
try { const d = new Intl.DateTimeFormat('es-AR', {weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires'}).format(new Date()); $('#today').textContent = d.charAt(0).toUpperCase() + d.slice(1); const h = $('#hiDate'); if (h) h.textContent = d.charAt(0).toUpperCase() + d.slice(1) + ' · Tu portada, según lo que te interesa.'; } catch (e) {}
// province
const PV = {
  cuyo: [['Producción','La Feria Agroproductiva tiene lista de espera de expositores','valle-uco'],['Turismo','En el feriado largo se registró casi un 90% de ocupación','cena-bodega'],['Agenda','La Fiesta Nacional del Sol presentó su grilla','fiesta-sol'],['Transporte','Acuerdo entre los trabajadores y la empresa de colectivos','colectivos']],
  mendoza: [['Turismo','Récord de visitantes en el Parque Aconcagua durante el verano','aconcagua'],['Vinos','Bodegas mendocinas suman propuestas de enoturismo','valle-uco'],['Gastronomía','Mendoza, entre los destinos gastronómicos más elegidos','cena-bodega'],['Ciudad','Cambian los recorridos de colectivos en el Gran Mendoza','colectivos']],
  sanjuan: [['Comercio','Nueva caída de ventas en los comercios sanjuaninos','super-senora'],['Turismo','El Valle de la Luna recibió más visitantes que el año pasado','valle-luna'],['Producción','La Feria Agroproductiva tiene lista de espera','vinedo'],['Agenda','La Fiesta Nacional del Sol presentó su grilla','fiesta-sol']],
  sanluis: [['Comercio','Los supermercados puntanos lanzan promociones por el finde largo','super'],['Agenda','Fiesta de la Calle Angosta: horarios y artistas','fiesta-sol'],['Gastronomía','Cocina de los valles: cinco platos para probar en San Luis','trucha'],['Turismo','Los valles puntanos se preparan para la temporada','aconcagua']],
  larioja: [['Agenda','Festival del Folklore en La Rioja: la grilla completa','fiesta-sol'],['Turismo','Los Colorados y Talampaya, entre los destinos más buscados','colorados'],['Producción','Olivicultores riojanos proyectan una buena cosecha','vinedo'],['Turismo','Cinco paradas imperdibles en la ruta del adobe','valle-luna']]};
const PNM = {cuyo: 'Cuyo', mendoza: 'Mendoza', sanjuan: 'San Juan', sanluis: 'San Luis', larioja: 'La Rioja'};
const pvEl = $('#pv');
const setP = p => { $$('.seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.p === p)); try { localStorage.setItem('c360-prov', p); } catch (e) {}
  const nm = $('#pvName'); if (nm) nm.textContent = PNM[p];
  if (pvEl) { const L = PV[p].slice(0, pvEl.closest('.two') ? 2 : 4); pvEl.innerHTML = L.map(([k, t, img]) => `<article class="st${img ? '' : ' t'}">${img ? `<a href="nota.html" class="ph" tabindex="-1" aria-hidden="true"><img src="img/${img}.jpg" alt="" ></a>` : ''}<span class="kick">${k}</span><h3><a href="nota.html">${t}</a></h3><p class="meta">Hace ${1 + Math.floor(Math.random() * 6)} h</p></article>`).join(''); } };
let p0 = 'cuyo'; try { p0 = localStorage.getItem('c360-prov') || (document.body.dataset.logged ? 'sanjuan' : 'cuyo'); } catch (e) {}
if (!PV[p0]) p0 = 'cuyo'; setP(p0); $$('.seg button').forEach(b => b.onclick = () => setP(b.dataset.p));
// agenda
const AG = {abr: [['12','Abr','Noche de los museos','Ciudad de Mendoza · Gratis','Cultura'],['19','Abr','Feria del libro regional','San Juan · Gratis','Libros'],['26','Abr','Ciclo de cine al aire libre','San Luis · Gratis','Cine']],
  may: [['20','May','Festival de la Vendimia de Mendoza','Guaymallén · Evento gratuito','Fiesta'],['21','May','Festival del Folklore en La Rioja','La Rioja capital · Evento gratuito','Música'],['22','May','Fiesta de la Calle Angosta','San Luis · Evento gratuito','Música']],
  jun: [['7','Jun','Ruta del vino en bicicleta','Valle de Tulum, San Juan','Turismo'],['14','Jun','Encuentro de artesanos','Chilecito, La Rioja','Artesanía'],['28','Jun','Semana de la gastronomía cuyana','Mendoza · Con reserva','Sabores']]};
const ag = $('#ag');
if (ag) { const tabs = $$('.ag-tabs button'); const setA = m => { tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.m === m)); ag.innerHTML = AG[m].map(([d, mo, t, w, tag]) => `<li><div class="d"><b>${d}</b><span>${mo}</span></div><div><h3>${t}</h3><p>${w}</p><span class="tag">${tag}</span></div></li>`).join(''); };
  tabs.forEach(t => t.onclick = () => setA(t.dataset.m)); setA('may'); }
// newsletter
const f = $('#nlf'); if (f) f.addEventListener('submit', e => { e.preventDefault(); const em = $('#nle'), ck = $('#nlc'), m = $('#nlm'), ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim());
  if (!ok) { m.textContent = 'Revisá el email (por ejemplo, nombre@correo.com).'; em.setAttribute('aria-invalid', 'true'); em.focus(); return; }
  em.removeAttribute('aria-invalid'); if (!ck.checked) { m.textContent = 'Para suscribirte, aceptá la política de privacidad.'; ck.focus(); return; }
  m.textContent = '¡Listo! Te llega el primer resumen mañana a las 7.'; em.value = ''; ck.checked = false; });
// grid overlay
const gv = document.createElement('div'); gv.className = 'gridv'; gv.setAttribute('aria-hidden', 'true'); gv.innerHTML = '<div class="wrap">' + '<span></span>'.repeat(12) + '</div>'; document.body.append(gv);
if (/[?&]grid/.test(location.search)) document.documentElement.classList.add('show-grid');
// reveal
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold: .12});
$$('.reveal').forEach(el => io.observe(el));
}