/* Ploúsios Production — site engine. Renders shared chrome + each page from data.js */
{
const BASE = window.PP_DATA;
let D = BASE;
try { const o = localStorage.getItem('pp_data'); if (o) D = JSON.parse(o); } catch (e) {}
const C = D.config;
const PAGE = document.body.dataset.page || 'home';
let LANG = 'en'; try { LANG = localStorage.getItem('pp_lang') || 'en'; } catch (e) {}

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t = s => (LANG === 'hi' && D.hi && D.hi[s]) || s;
const isId = v => typeof v === 'number' || /^\d+$/.test(String(v));
const src = (v, w = 800) => {
  if (!isId(v)) return String(v || '');
  if (C.imageMode === 'local') return `assets/img/${v}-${w <= 500 ? 400 : w <= 1000 ? 800 : 1600}.webp`;
  return `https://images.pexels.com/photos/${v}/pexels-photo-${v}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
};
const img = (v, o = {}) => {
  const w = o.w || 800, cap = o.cap || o.alt || 'Ploúsios Production';
  const set = isId(v) ? ` srcset="${src(v,400)} 400w, ${src(v,800)} 800w, ${src(v,1600)} 1600w" sizes="${o.sizes || '(min-width:900px) 33vw, 70vw'}"` : '';
  return `<div class="ph ${o.cls || ''}" data-cap="${esc(cap)}"${o.par ? ' data-par' : ''}><img src="${esc(src(v, w))}"${set} alt="${esc(o.alt || cap)}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`;
};
const tag = s => (C.showSampleTags && s) ? '<span class="sample" title="Placeholder content — replace in the admin panel">Sample</span>' : '';
const wa = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
const tel = 'tel:' + C.phone.replace(/\s/g, '');
const where = C.city ? `in ${C.city}` : 'across India';
const fmtDate = (s, o = { day:'numeric', month:'long', year:'numeric' }) => new Date(s).toLocaleDateString('en-IN', o);
const byId = (arr, id) => arr.find(x => x.id === id);
const ig = C.instagram || 'https://www.instagram.com/';
const team = D.team || [{role:'Founder & Creative Director', name:C.founderName, photo:C.founderPhoto},{role:'Casting Director'},{role:'Head of Production'},{role:'Events Lead'}];

const I = {
  wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.8 9.8 0 0 0-8.4 14.8L2.3 21.7l4.8-1.3A9.8 9.8 0 1 0 12 2.2z" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8.6 7.4c.3-.6.6-.6.9-.6h.6c.2 0 .4 0 .6.5l.8 1.8c.1.2.1.4 0 .6l-.6.8c-.1.2-.1.4 0 .6a6.6 6.6 0 0 0 2.7 2.7c.2.1.4.1.6 0l.8-.6c.2-.1.4-.1.6 0l1.8.8c.4.2.5.4.5.6v.6c0 .3 0 .6-.6.9-1 .6-2.4.7-4.4-.5a10.4 10.4 0 0 1-3.8-3.8c-1.2-2-1.1-3.4-.5-4.4z" fill="currentColor"/></svg>',
  tel:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  ig:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="17.5" cy="6.5" r="1.1" fill="currentColor"/></svg>',
  yt:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>',
  fb:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z" fill="currentColor"/></svg>',
  arr:'<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  l:'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  r:'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
  play:'<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>'
};
const logo = (h = 40) => `<svg viewBox="0 0 236 48" style="height:${h}px" role="img" aria-label="${esc(C.brand)}"><circle cx="24" cy="24" r="21.5" fill="none" stroke="#C9A86A" stroke-width="1"/><circle cx="24" cy="24" r="17.5" fill="none" stroke="#C9A86A" stroke-width=".5" opacity=".6"/><text x="24" y="32.5" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="25" font-style="italic" fill="#C9A86A">P</text><text x="58" y="28" font-family="Cormorant Garamond,Georgia,serif" font-size="23" letter-spacing="4.2" fill="currentColor">PLOÚSIOS</text><text x="59" y="42" font-family="Inter,Arial,sans-serif" font-size="8" letter-spacing="5.6" fill="#C9A86A">PRODUCTION</text></svg>`;

/* ---------- shared chrome ---------- */
const NAV = [['about.html','About','about'],['models.html','Models','models'],['events.html','Shows & Events','events'],['production.html','Photoshoots','production'],['designers.html','Designers','designers'],['careers.html','Careers','careers'],['gallery.html','Gallery','gallery'],['contact.html','Contact','contact']];
const MENU = [['index.html','Home','home'],...NAV.slice(0,7),['testimonials.html','Testimonials','testimonials'],['blog.html','Blog','blog'],['faq.html','FAQ','faq'],['contact.html','Contact','contact']];
const active = p => (p === PAGE || (PAGE === 'model' && p === 'models') || (PAGE === 'designer' && p === 'designers') || (PAGE === 'post' && p === 'blog')) ? ' on' : '';

function chrome() {
  let showLoader = true; try { showLoader = !sessionStorage.getItem('pp_seen'); sessionStorage.setItem('pp_seen', 1); } catch (e) {}
  const pre = showLoader ? `<div id="loader" aria-hidden="true"><svg viewBox="0 0 236 80"><circle class="mono" cx="118" cy="28" r="24"/><text class="word" x="118" y="37" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="26" font-style="italic" fill="#C9A86A">P</text><text class="word" x="118" y="72" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="17" letter-spacing="5">PLOÚSIOS</text><rect class="bar" x="88" y="78" width="60" height="1"/></svg></div>` : '';
  document.body.insertAdjacentHTML('afterbegin', `${pre}<a href="#main" class="sample" style="position:absolute;left:-999px">Skip to content</a>
  <header class="hdr" id="hdr"><div class="wrap">
    <a class="logo" href="index.html">${logo(40)}</a>
    <nav class="nav" aria-label="Main">${NAV.map(([h,l,p]) => `<a href="${h}" class="${active(p)}">${t(l)}</a>`).join('')}</nav>
    <div class="hdr-r"><button class="lang" id="lang" aria-label="Switch language">${LANG === 'hi' ? 'EN' : 'हिं'}</button><a class="btn sm" href="contact.html#enquiry">${t('Book Now')}</a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button></div>
  </div></header>
  <div class="menu" id="menu">${MENU.map(([h,l,p],i) => `<a class="m${active(p)}" href="${h}" style="transition-delay:${.04*i}s">${t(l)}</a>`).join('')}
    <div class="mfoot"><a href="${tel}">${esc(C.phone)}</a>${C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : ''}<a class="btn" href="contact.html#enquiry">${t('Book Now')}</a></div></div>`);
  document.body.insertAdjacentHTML('beforeend', `
  <footer class="ftr"><div class="wrap"><div class="cols">
    <div><a href="index.html" style="color:var(--ivy)">${logo(46)}</a><p class="it" style="font-size:24px;margin:22px 0 6px">${t(C.tagline)}</p><p style="color:var(--mutd);max-width:36ch">${esc(C.meaning)} Fashion shows, modeling, photoshoots and events ${where}.</p>
      <div class="soc"><a href="${esc(ig)}" aria-label="Instagram" rel="noopener">${I.ig}</a>${C.youtube ? `<a href="${esc(C.youtube)}" aria-label="YouTube" rel="noopener">${I.yt}</a>` : `<a href="${esc(ig)}" aria-label="YouTube" rel="noopener">${I.yt}</a>`}${C.facebook ? `<a href="${esc(C.facebook)}" aria-label="Facebook" rel="noopener">${I.fb}</a>` : `<a href="${esc(ig)}" aria-label="Facebook" rel="noopener">${I.fb}</a>`}</div></div>
    <div><h5>Explore</h5><ul>${MENU.slice(1,11).map(([h,l]) => `<li><a href="${h}">${t(l)}</a></li>`).join('')}</ul></div>
    <div><h5>Services</h5><ul><li><a href="models.html">Model management</a></li><li><a href="events.html">Fashion shows</a></li><li><a href="events.html#types">Beauty pageants</a></li><li><a href="production.html">Photoshoots & ad films</a></li><li><a href="designers.html">Designer showcases</a></li><li><a href="events.html#organise">Corporate & private events</a></li><li><a href="careers.html">Castings & careers</a></li></ul></div>
    <div><h5>Contact</h5><ul><li><a href="${tel}">${esc(C.phone)}</a></li><li><a href="${wa('Hello Ploúsios Production!')}" rel="noopener">WhatsApp us</a></li>${C.email ? `<li><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>` : ''}${C.address ? `<li>${esc(C.address)}</li>` : ''}${C.mapsLink ? `<li><a href="${esc(C.mapsLink)}" rel="noopener">Find us on Google Maps</a></li>` : ''}${C.instagramHandle ? `<li><a href="${esc(ig)}" rel="noopener">${esc(C.instagramHandle)}</a></li>` : ''}<li>${esc(C.officeHours)}</li></ul>
      <h5 style="margin-top:30px">Newsletter</h5><p style="color:var(--mutd);font-size:14px;margin:0">Castings, show dates and invites — first.</p>
      <form class="news" data-form="Newsletter signup"><input type="email" name="email" required placeholder="Your email" aria-label="Email"><button>Join</button></form></div>
  </div>
  <div class="fbot"><span>© 2026 ${esc(C.brand)}. All rights reserved.</span><span class="credit">Website Designed &amp; Developed by <a href="${esc(C.creditUrl)}" rel="noopener">${esc(C.creditName)}</a></span></div></div></footer>
  <div class="fab"><a class="tel" href="${tel}" aria-label="${t('Call')} ${esc(C.phone)}">${I.tel}</a><a class="wa" href="${wa('Hello Ploúsios Production! I would like to know more.')}" aria-label="WhatsApp" rel="noopener" style="position:relative">${I.wa}</a></div>
  <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">${I.l}</button><div class="ph" id="lbph" data-cap="Photo"><img alt=""></div><button class="nx" aria-label="Next">${I.r}</button><div class="cnt" id="lbc"></div></div>
  <div class="modal" id="modal" role="dialog" aria-modal="true"><div class="box"><button class="x" aria-label="Close">✕</button><div id="mbody"></div></div></div>`);
}

/* ---------- reusable blocks ---------- */
const phero = (title, kick, im, crumbs = '') => `<section class="phero">${img(im, { w:1600, eager:1, cls:'', par:1, sizes:'100vw', cap:title })}<div class="wrap"><div class="crumbs"><a href="index.html">Home</a> / ${crumbs || esc(kick)}</div><p class="kick">${esc(kick)}</p><h1>${title}</h1></div></section>`;
const head = (kick, title, right = '', cls = '') => `<div class="head ${cls}"><div><p class="kick">${esc(kick)}</p><h2>${title}</h2></div>${right}</div>`;
const rnav = id => `<div class="rnav"><button data-rail="${id}" data-dir="-1" aria-label="Previous">${I.l}</button><button data-rail="${id}" data-dir="1" aria-label="Next">${I.r}</button></div>`;
const modelCard = m => `<a class="card mcard hov" href="model.html#${m.id}" data-tags="${m.tags.join(' ')}">${tag(m.sample).replace('class="sample"','class="sample tagpos"')}${img(m.cover, { cap:m.name, alt:`${m.name}, ${m.gender} model, ${m.city}` })}<div class="over">${esc(m.height)}<br>${esc(m.measure)}<br>Eyes ${esc(m.eyes)} · Hair ${esc(m.hair)}</div><h4>${esc(m.name)}</h4><div class="stats"><span>${esc(m.height.split('·')[0])}</span><span>${esc(m.city)}</span><span>${esc(m.look)}</span></div></a>`;
const designerCard = d => `<a class="card hov" href="designer.html#${d.id}">${tag(d.sample).replace('class="sample"','class="sample tagpos"')}${img(d.photo, { cap:d.label })}<p class="kick" style="margin-bottom:8px">${esc(d.label)}</p><h4>${esc(d.name)}</h4><div class="meta">${esc(d.speciality)} · ${esc(d.city)}</div><span class="link" style="margin-top:14px">${t('View Collection')} ${I.arr}</span></a>`;
const cdBox = iso => `<div class="cd" data-cd="${esc(iso)}"><div><b>00</b><span>Days</span></div><div><b>00</b><span>Hrs</span></div><div><b>00</b><span>Min</span></div><div><b>00</b><span>Sec</span></div></div>`;
const evBanner = (e, i = 0) => `<article class="evb rv" id="${e.id}"${i % 2 ? ' style="direction:rtl"' : ''}>${img(e.poster, { w:1200, cap:e.title })}<div class="txt" style="direction:ltr"><p class="kick">${t('Upcoming event')} · ${esc(e.type)} ${tag(e.sample)}</p><h2 style="font-size:clamp(32px,4.4vw,52px)">${esc(e.title)}</h2><p class="mut" style="color:var(--mutd)">${esc(e.blurb)}</p>${cdBox(e.date)}<div class="facts"><span><b>${fmtDate(e.date, { weekday:'short', day:'numeric', month:'short', year:'numeric' })}</b></span><span>${esc(e.venue || 'Venue to be announced')}${e.city ? ', ' + esc(e.city) : ''}</span>${e.price ? `<span>Entry pass from <b>₹${e.price}</b></span>` : ''}</div><div class="btns" style="margin-top:28px"><button class="btn" data-register="${e.id}">Register as Participant</button><button class="btn ghost" data-pass="${e.id}">Buy Entry Pass</button></div></div></article>`;
const sampleNote = txt => C.showSampleTags ? `<p class="note" style="margin-top:18px">${txt}</p>` : '';

/* ---------- forms ---------- */
const F = (n, l, type = 'text', o = {}) => ({ n, l, type, ...o });
function form(subject, fields, o = {}) {
  const f = fields.map(x => {
    const id = `${subject.replace(/\W+/g,'-').toLowerCase()}-${x.n}`;
    const req = x.req ? ' required' : '', star = x.req ? ' <i>*</i>' : '';
    let ctl;
    if (x.type === 'select') ctl = `<select id="${id}" name="${x.n}"${req}><option value="">Select…</option>${x.opts.map(v => `<option${v === x.val ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>`;
    else if (x.type === 'textarea') ctl = `<textarea id="${id}" name="${x.n}"${req} placeholder="${esc(x.ph || '')}">${esc(x.val || '')}</textarea>`;
    else if (x.type === 'file') ctl = `<input id="${id}" type="file" name="${x.n}" accept="${x.accept || 'image/*'}"${x.multi ? ' multiple' : ''}${req}>`;
    else ctl = `<input id="${id}" type="${x.type}" name="${x.n}"${req}${x.min != null ? ` min="${x.min}"` : ''}${x.max != null ? ` max="${x.max}"` : ''} value="${esc(x.val || '')}" placeholder="${esc(x.ph || '')}"${x.type === 'tel' ? ' inputmode="tel" autocomplete="tel"' : x.type === 'email' ? ' autocomplete="email"' : x.n === 'name' ? ' autocomplete="name"' : ''}>`;
    return `<div class="fld${x.full || x.type === 'textarea' ? ' full' : ''}"><label for="${id}">${esc(x.l)}${star}</label>${ctl}${x.hint ? `<span class="hint">${esc(x.hint)}</span>` : ''}</div>`;
  }).join('');
  return `<form class="form" data-form="${esc(subject)}" novalidate>${f}<div class="full" style="display:flex;flex-wrap:wrap;gap:14px;align-items:center"><button class="btn" type="submit">${t(o.submit || 'Send enquiry')}</button><span class="note">We reply on WhatsApp, usually within a day.</span></div></form>`;
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const baseContact = [F('name','Full name','text',{req:1}), F('phone','Phone / WhatsApp','tel',{req:1}), F('email','Email','email')];

async function submitForm(fm) {
  if (!fm.checkValidity()) { fm.reportValidity(); return; }
  const subject = fm.dataset.form, fd = new FormData(fm), lines = [];
  let hasFiles = false;
  for (const el of fm.elements) {
    if (!el.name) continue;
    const lab = fm.querySelector(`label[for="${el.id}"]`)?.textContent.replace('*','').trim() || el.name;
    if (el.type === 'file') { if (el.files.length) { hasFiles = true; lines.push(`${lab}: ${[...el.files].map(f => f.name).join(', ')} (attaching)`); } }
    else if (el.value) lines.push(`${lab}: ${el.value}`);
  }
  const text = `*${subject} — ${C.brand} website*\n` + lines.join('\n');
  let emailed = false;
  if (C.formEndpoint) {
    try {
      fd.append('subject', `${subject} — website`); fd.append('from_name', C.brand);
      if (C.formAccessKey) fd.append('access_key', C.formAccessKey);
      const r = await fetch(C.formEndpoint, { method:'POST', body:fd, headers:{ Accept:'application/json' } });
      emailed = r.ok;
    } catch (e) { emailed = false; }
  }
  fm.reset();
  openModal(`<div class="thanks"><div class="mk">✓</div><h3>Thank you.</h3><p>${emailed ? `Your ${esc(subject.toLowerCase())} has reached our team by email.` : `Your ${esc(subject.toLowerCase())} is ready.`} ${emailed ? 'For the fastest reply, send a copy on WhatsApp too.' : 'Tap below to send it to our team on WhatsApp — it only takes a second.'}</p>${hasFiles ? '<p class="note">Please attach your photos or files in the WhatsApp chat.</p>' : ''}<div class="btns" style="justify-content:center;margin-top:20px"><a class="btn" href="${wa(text)}" rel="noopener">${I.wa.replace('<svg','<svg width="20" height="20"')} Send on WhatsApp</a></div><p class="note" style="margin-top:14px">Or call us on ${esc(C.phone)}</p></div>`);
}

/* ---------- modal / lightbox ---------- */
function openModal(html) { $('#mbody').innerHTML = html; $('#modal').classList.add('open'); document.body.style.overflow = 'hidden'; setTimeout(() => $('#modal .x').focus(), 30); bindImgs($('#mbody')); }
function closeModal() { $('#modal').classList.remove('open'); document.body.style.overflow = ''; }
let LB = { list:[], i:0 };
function lbShow() { const v = LB.list[LB.i], ph = $('#lbph'); ph.classList.remove('noimg'); ph.querySelector('.art')?.remove(); const im = $('img', ph); im.classList.remove('ld'); im.src = src(v, 1600); $('#lbc').textContent = `${LB.i + 1} / ${LB.list.length}`; }
function lbOpen(list, i) { LB = { list, i }; $('#lb').classList.add('open'); document.body.style.overflow = 'hidden'; lbShow(); }
function lbClose() { $('#lb').classList.remove('open'); document.body.style.overflow = ''; }

/* ---------- pages ---------- */
const P = {};

P.home = () => {
  const ups = D.events.filter(e => e.upcoming && new Date(e.date) > new Date());
  const ev = ups[0] || D.events.find(e => e.upcoming);
  const F_ = D.models.filter(m => m.gender === 'female').slice(0, 4), M_ = D.models.filter(m => m.gender === 'male').slice(0, 4);
  const mix = F_.flatMap((m, i) => [m, M_[i]]).filter(Boolean);
  const dz = [...D.designers.filter(d => d.side === 'women').slice(0, 2), ...D.designers.filter(d => d.side === 'men').slice(0, 2)];
  const svcs = [['Modeling','models.html'],['Fashion Shows','events.html'],['Events','events.html#types'],['Photoshoots','production.html'],['Designers','designers.html'],['Careers','careers.html']];
  const strip = svcs.map(([l,h]) => `<a href="${h}">${l}</a>`).join('');
  const tm = D.testimonials;
  return `
  <section class="hero">${C.heroVideo ? `<video autoplay muted loop playsinline poster="${esc(src(D.heroSlides[0],1600))}"><source src="${esc(C.heroVideo)}" type="video/mp4"></video>` :
    `<div class="slides" data-par>${D.heroSlides.map((s, i) => `<div class="slide${i ? '' : ' on'}">${img(s, { w:1600, eager:!i, sizes:'100vw', cap:'' })}</div>`).join('')}</div>`}
    <div class="beams" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="wrap"><p class="kick">${esc(C.brand)} · Fashion · Modeling · Events</p><h1 class="rv in">${LANG === 'hi' ? t('Where Talent Meets the Spotlight') : 'Where Talent Meets <em>the Spotlight</em>'}</h1>
    <p class="lead">${t(C.tagline)} ${esc(C.bio || `Fashion shows, model management, photoshoots and events ${where}.`)}</p>
    <div class="btns"><a class="btn" href="production.html#book">${t('Book a Shoot')}</a><a class="btn ghost" href="careers.html#register">${t('Join Us as Model / Designer')}</a></div>
    ${C.heroVideo ? '' : `<div class="dots">${D.heroSlides.map((_, i) => `<button aria-label="Slide ${i + 1}" class="${i ? '' : 'on'}" data-slide="${i}"></button>`).join('')}</div>`}</div>
    <span class="scrollcue">SCROLL</span></section>
  <div class="strip" aria-label="Services"><div class="track">${strip}${strip}${strip}${strip}</div></div>

  <section class="band"><div class="wrap split">
    <div class="stack-ph rv">${img(13162252, { cap:'On the ramp' })}${img(3779072, { cap:'Behind the scenes' })}</div>
    <div class="rv d1"><p class="kick">The house of Ploúsios</p><h2>${LANG === 'hi' ? t(C.tagline) : 'Rich in talent. <em>Rich in style.</em>'}</h2>
      <p class="lead mut">${esc(C.meaning)} We are a fashion, modeling, photoshoot and events production house — casting fresh faces, building portfolios, producing shoots and putting designers and models on stages that match their ambition.</p>
      <blockquote class="quote">${esc(C.founderQuote)}</blockquote>
      <div class="who"><div class="avatar">${C.founderPhoto ? `<img src="${esc(src(C.founderPhoto,200))}" alt="${esc(C.founderName)}">` : 'P'}</div><div><b>${esc(C.founderName || 'Founder')}</b><div class="mut" style="font-size:14px">${esc(C.founderTitle)} ${C.founderQuoteSample ? tag(1) : ''}</div></div></div>
      <p style="margin-top:30px"><a class="link" href="about.html">Our story ${I.arr}</a></p></div>
  </div></section>

  <section class="band dark" style="padding-block:clamp(56px,7vw,96px)"><div class="wrap"><div class="stats-g">${D.stats.map(s => `<div class="stat"><b data-count="${+s.n}">0</b><span>${esc(s.label)}</span></div>`).join('')}</div>${D.statsSample ? sampleNote('Sample figures — replace with your real numbers in the admin panel.') : ''}</div></section>
  <div class="bigm" aria-hidden="true"><div class="track">${Array.from({ length:4 }, () => '<span>Rich in Talent</span><b>✦</b><span class="f">Rich in Style</span><b>✦</b>').join('')}</div></div>

  ${ev ? `<section class="band" style="padding-bottom:0"><div class="wrap">${evBanner(ev)}</div></section>` : ''}

  <section class="band"><div class="wrap">${head('The faces', 'Featured <em>models</em>', rnav('fm'))}
    <div class="rail" id="fm">${mix.map(modelCard).join('')}</div>
    <div class="btns" style="margin-top:34px"><a class="btn ghost on-ivy" href="models.html">All models</a><a class="link" style="align-self:center" href="models.html#apply">${t('Apply now')} ${I.arr}</a></div></div></section>

  <section class="band ivy2"><div class="wrap">${head('The labels', 'Featured <em>designers</em>', `<a class="link" href="designers.html">Women's & men's designers ${I.arr}</a>`)}
    <div class="grid g4">${dz.map((d, i) => `<div class="rv d${i % 4}">${designerCard(d)}</div>`).join('')}</div></div></section>

  <section class="band dark"><div class="wrap">${head('Portfolio', `${t('Latest work')}`, `<a class="link" href="gallery.html">Full gallery ${I.arr}</a>`)}
    <div class="mas" data-lbg>${D.gallery.slice(0, 8).map(g => `<a class="it hov" data-lb="${esc(g.img)}" href="#" aria-label="Open photo">${img(g.img, { cap:g.cat })}</a>`).join('')}</div>
    <div style="margin-top:clamp(56px,7vw,96px)" class="center"><p class="kick">On Instagram</p><h3 style="font-size:clamp(30px,5vw,48px)"><a href="${esc(ig)}" rel="noopener" class="igh">${esc(C.instagramHandle || 'Follow the house')}</a></h3><p class="mut" style="margin-bottom:24px">Reels from the ramp, casting calls and behind the scenes — every week.</p></div>
    <div class="ig" id="igfeed">${D.gallery.slice(8, 14).map(g => `<a href="${esc(ig)}" rel="noopener" aria-label="Open Instagram">${img(g.img, { cls:'sq', w:400, cap:'Instagram' })}</a>`).join('')}</div>
    <div class="center" style="margin-top:28px"><a class="btn ghost" href="${esc(ig)}" rel="noopener">${I.ig.replace('<svg','<svg width="18" height="18"')} Follow ${esc(C.instagramHandle || 'us')}</a></div></div></section>

  <section class="band"><div class="wrap">${head('Kind words', 'What our <em>people</em> say', rnav('tm'))}
    <div class="rail" id="tm" style="grid-auto-columns:min(84vw,380px)">${tm.map(tCard).join('')}</div></div></section>

  <section class="band ivy2" style="padding-block:clamp(48px,6vw,80px)"><div class="wrap"><p class="kick" style="justify-content:center">Partners & sponsors</p>
    <div class="logos" style="margin-top:20px">${D.partners.length ? D.partners.map(p => `<a href="${esc(p.url || '#')}" rel="noopener"><img src="${esc(p.logo)}" alt="${esc(p.name)}" loading="lazy"></a>`).join('') : Array.from({ length:6 }, () => `<a href="events.html#sponsor">Your brand here</a>`).join('')}</div></div></section>

  <section class="cta band">${img(19921434, { w:1600, par:1, sizes:'100vw', cap:'' })}<div class="wrap"><p class="kick" style="justify-content:center">Castings open</p><h2>${t('Ready to walk the ramp?')}<br><em>${t('Apply now')}.</em></h2><p class="lead" style="margin-inline:auto;color:rgba(247,243,236,.8)">Models, designers, makeup artists and crew — new faces welcome. ${t('We never charge for job applications.')}</p><div class="btns"><a class="btn" href="models.html#apply">Become a model</a><a class="btn ghost" href="designers.html#showcase">Showcase your collection</a></div></div></section>`;
};
const tCard = x => x.quote ? `<figure class="tcard" style="margin:0"><div class="role">${esc(x.role)}</div><blockquote class="q" style="margin:0">“${esc(x.quote)}”</blockquote><figcaption style="margin-top:auto"><b>${esc(x.name)}</b></figcaption>${x.video ? `<a class="link" href="${esc(x.video)}" rel="noopener">Watch video ${I.arr}</a>` : ''}</figure>`
  : `<figure class="tcard empty" style="margin:0"><div class="role">${esc(x.role)}</div><p class="q">A ${esc(x.role.toLowerCase())} review will appear here.</p><a class="link" style="margin-top:auto" href="testimonials.html#share">Worked with us? Share yours ${I.arr}</a></figure>`;

P.about = () => `
  ${phero('Our <em>story</em>', 'About', 3779072)}
  <section class="band"><div class="wrap split">
    <div class="rv"><p class="kick">Ploúsios — rich, abundant</p><h2>A production house built for <em>fresh talent</em></h2>
      <p class="lead mut">${esc(C.brand)} was founded on a simple belief: India is rich in talent, and talent deserves a stage, a lens and a mentor. We bring models, designers, stylists and brands together — and produce the shows, shoots and events that launch careers.</p>
      <p class="mut">From a first portfolio shoot to a final walk at a fashion week, we handle the whole journey: casting, grooming, styling, choreography, photography, production and promotion.</p></div>
    <div class="rv d1">${img(12850123, { cls:'tall', cap:'On the ramp' })}</div></div></section>
  <section class="band dark"><div class="wrap"><div class="grid g3">
    ${[['Vision','To be India\'s most trusted launchpad for fashion talent — where every walk, frame and show is produced to an international standard.'],['Mission','To discover new faces and designers, train them with care, and open real doors: paid shows, brand campaigns and lasting industry connections.'],['Values','Honesty first — no fees to apply. Safety and consent on every set. Craft over shortcuts. Diversity of looks, sizes, ages and backgrounds.']].map(([h,p],i) => `<div class="svc rv d${i}" style="border-color:rgba(201,168,106,.3)"><span class="n">${h}</span><h3>${h === 'Values' ? 'What we stand for' : h === 'Vision' ? 'Where we are going' : 'What we do every day'}</h3><p class="mut">${p}</p></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap">${head('The people', 'Founder & <em>team</em>')}
    <div class="split" style="margin-bottom:56px;align-items:start"><div class="rv">${C.founderPhoto ? img(C.founderPhoto, { cls:'tall', cap:C.founderName }) : `<div class="ph tall noimg" data-cap="Founder portrait"></div>`}</div>
      <div class="rv d1"><p class="kick">${esc(C.founderTitle)}</p><h3 style="font-size:clamp(32px,4vw,46px)">${esc(C.founderName || 'Founder')}</h3><blockquote class="quote">${esc(C.founderQuote)}</blockquote>${C.founderQuoteSample ? sampleNote('Sample quote — replace with the founder\'s own words.') : ''}</div></div>
    <div class="grid g4">${team.slice(1).map(m => `<div class="card rv">${m.photo ? img(m.photo, { cap:m.name }) : `<div class="ph noimg" data-cap="${esc(m.role)}"></div>`}<h4>${esc(m.name || m.role)}</h4><div class="meta">${m.name ? esc(m.role) : 'Profile coming soon'}</div></div>`).join('')}</div></div></section>
  <section class="band ivy2"><div class="wrap">${head('Why Ploúsios', 'Why <em>choose us</em>')}
    <div class="grid g4">${[['Experienced team','Casting directors, stylists, choreographers, photographers and producers who have done this many times over.'],['Industry network','Designers, brands, photographers and venues we work with season after season.'],['End-to-end production','Concept, casting, styling, shoot, show, edit and promotion — one team, one point of contact.'],['Real opportunities','Paid shows and campaigns for fresh faces. No fees to apply, ever.']].map(([h,p],i) => `<div class="svc rv d${i}"><span class="n">✦</span><h3>${h}</h3><p class="mut">${p}</p></div>`).join('')}</div></div></section>
  <section class="band"><div class="wrap split" style="align-items:start"><div>${head('Milestones', 'Our <em>journey</em>')}${sampleNote(D.timeline.some(x => x.sample) ? 'Sample milestones — replace with your real history and past shows.' : '')}</div>
    <div class="tl">${D.timeline.map(x => `<div class="rv"><b>${esc(x.year)}</b><p>${esc(x.text)}</p></div>`).join('')}</div></div></section>
  ${ctaSmall()}`;

const ctaSmall = () => `<section class="cta band">${img(13057832, { w:1600, par:1, sizes:'100vw', cap:'' })}<div class="wrap"><h2>${t('Ready to walk the ramp?')} <em>${t('Apply now')}.</em></h2><div class="btns"><a class="btn" href="models.html#apply">Become a model</a><a class="btn ghost" href="contact.html#enquiry">Talk to us</a></div></div></section>`;

P.models = () => {
  const sec = (g, title) => `<div class="msec" data-g="${g}" style="margin-bottom:clamp(56px,7vw,90px)">${head(g === 'female' ? 'Women' : 'Men', title, `<span class="note">${D.models.filter(m => m.gender === g).length} profiles</span>`)}<div class="grid g4">${D.models.filter(m => m.gender === g).map(modelCard).join('')}</div></div>`;
  return `
  ${phero('The Ploúsios <em>faces</em>', 'Modeling agency', 19376370)}
  <section class="band"><div class="wrap">
    <div class="chips" id="mf" role="tablist" aria-label="Filter models">${[['all','All'],['female','Female'],['male','Male'],['kids','Kids'],['plus-size','Plus-size'],['new-faces','New Faces']].map(([v,l],i) => `<button class="chip${i ? '' : ' on'}" data-f="${v}">${l}</button>`).join('')}</div>
    ${D.models.some(m => m.sample) ? sampleNote('Profiles marked Sample use stock photography as placeholders. Each one is replaced with a real Ploúsios model — with their consent and photos — from the admin panel.') : ''}
    <div style="margin-top:30px">${sec('female', t('Female Models'))}${sec('male', t('Male Models'))}</div>
    <div class="empty-st hide" id="mempty"><h3>New profiles coming soon</h3><p class="mut">We are building this board now. Kids (with guardian consent), plus-size and new faces are all welcome.</p><a class="btn" href="#apply">${t('Apply now')}</a></div>
  </div></section>
  <section class="band dark"><div class="wrap">${head('Agency services', 'We build <em>careers</em>, not just portfolios')}
    <div class="grid g4">${[['Portfolio shoots','Studio and outdoor portfolios with professional styling, hair and makeup — Indian and Western looks.',3779072],['Runway training','Walk, posture, turns and stage presence, taught by show choreographers before every season.',12850125],['Grooming & personality','Skin, hair, fitness guidance, communication and interview confidence for auditions and pageants.',11388583],['Model management','Bookings, contracts, comp cards and career planning with a dedicated manager.',8117820]].map(([h,p,im],i) => `<div class="card rv d${i}">${img(im, { cls:'wide', cap:h })}<h3>${h}</h3><p class="mut">${p}</p></div>`).join('')}</div></div></section>
  <section class="band" id="apply"><div class="wrap split" style="align-items:start">
    <div><p class="kick">Become a model</p><h2>Your first walk <em>starts here</em></h2><p class="lead mut">Send three clear photos in natural light, with minimal makeup. Our casting team reviews every application.</p><div class="trust">✦ ${t('We never charge for job applications.')}</div>
      <ul class="ticks"><li>Headshot — face clearly visible, hair away from face</li><li>Full-length — fitted plain clothes, standing straight</li><li>Profile — side view of face and body</li></ul></div>
    <div class="formbox">${form('Model application', [...baseContact.slice(0,1), F('age','Age','number',{req:1,min:3,max:80}), F('gender','Gender','select',{req:1,opts:['Female','Male','Non-binary','Prefer not to say']}), F('height','Height','text',{req:1,ph:"e.g. 5'8\" or 173 cm"}), F('city','City','text',{req:1}), baseContact[1], F('email','Email','email',{req:1}), F('instagram','Instagram link','url',{ph:'https://instagram.com/…',full:1}), F('headshot','Headshot photo','file',{req:1}), F('fulllength','Full-length photo','file',{req:1}), F('profile','Profile photo','file',{req:1,full:1,hint:'JPG or PNG. Applicants under 18 need a parent or guardian to apply with them.'})], { submit:'Submit application' })}</div>
  </div></section>`;
};

P.model = () => {
  const m = byId(D.models, location.hash.slice(1)) || D.models[0];
  document.title = `${m.name} — ${m.gender === 'female' ? 'Female' : 'Male'} Model | ${C.brand}`;
  const more = D.models.filter(x => x.gender === m.gender && x.id !== m.id);
  const specs = [['Age', m.age], ['Height', m.height], ['Measurements', m.measure], ['Eyes', m.eyes], ['Hair', m.hair], ['City', m.city], ['Experience', m.exp], ['Look', m.look]];
  return `
  <section class="band dark" style="padding-top:clamp(110px,14vw,150px)"><div class="wrap split" style="align-items:start">
    <div class="rv">${img(m.cover, { cls:'tall', eager:1, w:1200, cap:m.name, sizes:'(min-width:900px) 50vw, 100vw' })}</div>
    <div class="rv d1"><div class="crumbs"><a href="index.html">Home</a> / <a href="models.html">Models</a> / ${esc(m.name)}</div>
      <p class="kick">${m.gender === 'female' ? 'Female' : 'Male'} model ${tag(m.sample)}</p><h1 style="font-size:clamp(44px,7vw,84px)">${esc(m.name)}</h1>
      <div class="specs" style="background:rgba(201,168,106,.25);border-color:rgba(201,168,106,.25)">${specs.map(([k,v]) => `<div style="background:var(--blk2)"><span class="k">${k}</span>${esc(v)}</div>`).join('')}</div>
      <div class="btns"><button class="btn" data-book="${m.id}">Book this Model</button><button class="btn ghost" data-comp="${m.id}">${m.compCard ? 'Download comp card' : 'View comp card'}</button></div>
      ${m.sample ? `<p class="note" style="margin-top:20px">Sample profile with stock photography — to be replaced with a real Ploúsios model.</p>` : ''}</div></div></section>
  <section class="band"><div class="wrap">${head('Portfolio', `${esc(m.name.split(' ')[0])}'s <em>book</em>`, `<span class="note">${m.gallery.length} photos</span>`)}
    <div class="mas" data-lbg>${m.gallery.map(g => `<a class="it hov" data-lb="${esc(g)}" href="#" aria-label="Open photo">${img(g, { cap:m.name })}</a>`).join('')}</div>
    ${m.video ? `<div style="margin-top:48px"><p class="kick">Showreel</p><video controls preload="none" playsinline poster="${esc(src(m.cover,1200))}" style="width:100%;aspect-ratio:16/9;background:#000"><source src="${esc(m.video)}" type="video/mp4"></video></div>` : ''}</div></section>
  <section class="band ivy2"><div class="wrap">${head('More faces', `More ${m.gender === 'female' ? 'female' : 'male'} <em>models</em>`, rnav('more'))}<div class="rail" id="more">${more.map(modelCard).join('')}</div></div></section>`;
};

const EV_TYPES = [['Fashion shows','Runway productions for designers, brands and seasons.'],['Beauty pageants','Mr, Miss and Mrs titles — auditions, grooming and finale.'],['Designer showcases','Launch a collection in front of buyers, press and clients.'],['Brand launches','Product reveals with models, stage design and media.'],['Award nights','Red-carpet ceremonies, hosting, stage and production.'],['Corporate & private events','Gala dinners, weddings, sangeet shows and private soirées.'],['College fests','Inter-college fashion competitions, choreography and judging.']];
P.events = () => {
  const up = D.events.filter(e => e.upcoming), past = D.events.filter(e => !e.upcoming);
  return `
  ${phero('Fashion shows <em>&amp; events</em>', 'Shows & Events', 2263435)}
  <section class="band"><div class="wrap">${head('On stage soon', 'Upcoming <em>events</em>')}<div style="display:grid;gap:28px">${up.length ? up.map(evBanner).join('') : '<div class="empty-st"><h3>New dates coming soon</h3><p class="mut">Follow us on Instagram for the next announcement.</p></div>'}</div></div></section>
  <section class="band dark" id="types"><div class="wrap">${head('What we produce', 'Event <em>types</em>')}<div class="grid g4">${EV_TYPES.map(([h,p],i) => `<div class="svc rv d${i%4}" style="border-color:rgba(201,168,106,.3)"><span class="n">✦</span><h3>${h}</h3><p class="mut">${p}</p></div>`).join('')}<div class="svc rv" style="border-color:rgba(201,168,106,.3)"><span class="n">→</span><h3>Have an idea?</h3><p class="mut">Tell us about your event and we will plan it with you.</p><a class="link" href="#organise">Enquire ${I.arr}</a></div></div></div></section>
  <section class="band"><div class="wrap">${head('Archive', 'Past <em>events</em>')}<div style="display:grid;gap:clamp(48px,6vw,80px)">${past.map(e => `<article class="rv"><div class="head" style="margin-bottom:20px"><div><p class="kick">${esc(e.type)} · ${fmtDate(e.date, { month:'long', year:'numeric' })} ${tag(e.sample)}</p><h3 style="font-size:clamp(30px,4vw,44px)">${esc(e.title)}</h3><p class="mut" style="margin:0">${esc(e.blurb)}</p></div>${e.video ? `<a class="link" href="${esc(e.video)}" rel="noopener">Watch highlights ${I.arr}</a>` : ''}</div><div class="grid g3" data-lbg style="grid-template-columns:repeat(3,minmax(0,1fr))">${(e.gallery || []).slice(0, 6).map((g,i) => `<a class="hov" data-lb="${esc(g)}" href="#" aria-label="Open photo"${i > 2 ? ' style="display:none"' : ''}>${img(g, { cls:'sq', cap:e.title, w:600 })}</a>`).join('')}</div><button class="link" style="margin-top:16px;background:none;border-width:0 0 1px;cursor:pointer" data-lbopen>View all ${(e.gallery || []).length} photos ${I.arr}</button></article>`).join('')}</div></div></section>
  <section class="band ivy2" id="organise"><div class="wrap split" style="align-items:start"><div><p class="kick">Organise your event with us</p><h2>Your stage, <em>our production</em></h2><p class="lead mut">Concept, venue, stage and lights, models and choreography, hosts, photography and film — planned to your budget.</p><ul class="ticks"><li>Fashion shows, pageants and designer showcases</li><li>Brand launches, award nights and corporate galas</li><li>Weddings, private events and college fests</li></ul></div>
    <div class="formbox">${form('Event enquiry', [...baseContact, F('etype','Event type','select',{req:1,opts:EV_TYPES.map(x => x[0])}), F('date','Event date','date',{min:today()}), F('city','City','text',{req:1}), F('guests','Expected guests','number',{min:1}), F('budget','Budget','select',{opts:['Under ₹2 lakh','₹2 – 5 lakh','₹5 – 15 lakh','₹15 lakh +','Not sure yet']}), F('msg','Tell us about it','textarea')])}</div></div></section>
  <section class="band dark" id="sponsor"><div class="wrap split" style="align-items:start"><div><p class="kick">Become a sponsor</p><h2>Put your brand <em>on the runway</em></h2><p class="lead mut">Reach an audience that buys fashion, beauty and lifestyle — in the room and on every reel.</p>
    <ul class="ticks"><li>Logo on stage backdrop, step-and-repeat and passes</li><li>Branded segments, product placement and sampling</li><li>Instagram collaborations, reels and influencer coverage</li><li>Front-row seats and hospitality for your guests</li><li>Title, powered-by and associate packages</li></ul></div>
    <div class="formbox">${form('Sponsorship enquiry', [...baseContact.slice(0,2), F('email','Email','email',{req:1}), F('company','Company / brand','text',{req:1}), F('event','Event of interest','select',{opts:[...up.map(e => e.title),'Any upcoming event']}), F('tier','Package interest','select',{opts:['Title sponsor','Powered by','Associate','Gifting / product partner']}), F('msg','Message','textarea')])}</div></div></section>`;
};

const SHOOTS = [['Model portfolio shoots',3779072],['Fashion & catalogue shoots',18457831],['E-commerce product shoots',30697991],['Designer lookbooks',9853292],['Ad films',12333043],['Music videos',7780109],['Reels & social media content',36969625],['Pre-wedding & editorial',27813751]];
P.production = () => `
  ${phero('Photoshoots <em>&amp; production</em>', 'Photoshoots', 11388583)}
  <section class="band"><div class="wrap">${head('Services', 'From one frame to a <em>full campaign</em>', `<a class="btn" href="#book">${t('Book a Shoot')}</a>`)}
    <div class="grid g4">${SHOOTS.map(([h,im],i) => `<a href="#book" class="card hov rv d${i%4}" data-shoot="${esc(h)}">${img(im, { cap:h })}<h4>${h}</h4><span class="link" style="margin-top:6px">Get a quote ${I.arr}</span></a>`).join('')}</div></div></section>
  <section class="band dark"><div class="wrap">${head('Behind the scenes', 'On <em>set</em>')}
    <div class="mas" data-lbg>${[3779072,11388583,8117820,12333043,30697991,30697993,39714848].map(g => `<a class="it hov" data-lb="${g}" href="#" aria-label="Open photo">${img(g, { cap:'Behind the scenes' })}</a>`).join('')}</div>
    <div class="grid g3" style="margin-top:48px">${D.videos.map(v => `<a class="vid hov" href="${esc(v.url || ig)}" rel="noopener">${img(v.poster, { cls:'wide', cap:v.title })}<span class="play">${I.play}</span><h4 style="margin-top:12px">${esc(v.title)}</h4></a>`).join('')}</div></div></section>
  <section class="band"><div class="wrap">${head('Packages', 'Choose your <em>shoot</em>', '<span class="note">Every quote is tailored — tell us what you need.</span>')}
    <div class="grid g3">${[['Silver','For new faces & first portfolios',['Half-day studio shoot','1 photographer, 1 assistant','2 looks','Basic hair & makeup','15 edited photos']],['Gold','For designers, brands & catalogues',['Full-day studio or outdoor shoot','Photographer + stylist','Up to 5 looks','Professional hair & makeup','40 edited photos + 3 reels'],1],['Platinum','For campaigns, ad films & lookbooks',['Multi-day production','Creative director, DOP & full crew','Model casting & location','Hair, makeup & wardrobe styling','Full photo set + ad film / reels']]].map(([n,s,li,feat]) => `<div class="pkg rv${feat ? ' feat' : ''}"><p class="kick">${feat ? 'Most booked' : 'Package'}</p><h3 style="font-size:40px;margin:0">${n}</h3><p class="${feat ? '' : 'mut'}" style="margin:0;${feat ? 'color:var(--mutd)' : ''}">${s}</p><hr class="rule"><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul><a href="#book" class="btn${feat ? '' : ' ghost on-ivy'}" data-pkg="${n}">Get Quote</a></div>`).join('')}</div></div></section>
  <section class="band ivy2" id="book"><div class="wrap split" style="align-items:start"><div><p class="kick">Book a shoot</p><h2>Pick a date. <em>We'll do the rest.</em></h2><p class="lead mut">Share the basics and we will send a shoot plan and quote on WhatsApp.</p></div>
    <div class="formbox">${form('Shoot booking', [...baseContact, F('shoot','Shoot type','select',{req:1,opts:SHOOTS.map(s => s[0])}), F('package','Package','select',{opts:['Silver','Gold','Platinum','Custom']}), F('date','Preferred date','date',{req:1,min:today()}), F('city','City','text',{req:1}), F('msg','Brief','textarea',{ph:'Number of looks, models needed, references…'})], { submit:'Book a Shoot' })}</div></div></section>`;

P.designers = () => {
  const cats = { women:{ Indian:'Bridal lehengas, sarees, anarkalis, sharara & suit sets', Western:'Evening gowns, cocktail dresses, co-ords & partywear' }, men:{ Indian:'Sherwanis, kurta sets, Indo-western, bandhgala & Nehru jackets', Western:'Tuxedos, suits, blazers & luxury casuals' } };
  const panel = side => `<div class="dpanel${side === 'men' ? ' hide' : ''}" data-side="${side}"><div class="grid g2" style="margin-bottom:36px">${Object.entries(cats[side]).map(([k,v]) => `<div class="svc" style="padding:18px 0"><span class="n">${k}</span><p style="margin:0">${v}</p></div>`).join('')}</div><div class="grid g4">${D.designers.filter(d => d.side === side).map(designerCard).join('')}</div></div>`;
  const look = D.designers.flatMap(d => d.collection.map(c => ({ img:c, tags:[...d.styles, d.side], label:d.label })));
  return `
  ${phero('The <em>designers</em>', 'Designers', 9853308)}
  <section class="band"><div class="wrap"><div class="tabs" role="tablist"><button class="tab on" data-tab="women" role="tab">Women's Designers</button><button class="tab" data-tab="men" role="tab">Men's Designers</button></div>
    ${panel('women')}${panel('men')}${D.designers.some(d => d.sample) ? sampleNote('Sample designer profiles — replace with the labels you work with in the admin panel.') : ''}</div></section>
  <section class="band dark"><div class="wrap">${head('Lookbook', 'The <em>lookbook</em>')}
    <div class="chips" id="lf">${['All','Indian','Western','Bridal','Men','Women','Festive','Partywear'].map((l,i) => `<button class="chip${i ? '' : ' on'}" data-f="${l.toLowerCase()}">${l}</button>`).join('')}</div>
    <div class="mas" data-lbg id="lbk">${look.map(l => `<a class="it hov" data-lb="${esc(l.img)}" href="#" data-tags="${l.tags.join(' ')}" aria-label="Open photo">${img(l.img, { cap:l.label })}</a>`).join('')}</div></div></section>
  <section class="band" id="showcase"><div class="wrap split" style="align-items:start"><div><p class="kick">For designers</p><h2>Showcase your <em>collection</em> with us</h2><p class="lead mut">Runway slots at our shows, lookbook shoots with our models, and introductions to buyers and stylists.</p><div class="trust">✦ No fee to submit your collection for review.</div></div>
    <div class="formbox">${form('Designer showcase application', [F('name','Designer name','text',{req:1}), F('label','Label / brand name','text',{req:1}), baseContact[1], F('email','Email','email',{req:1}), F('city','City','text',{req:1}), F('cat','Designs for','select',{req:1,opts:["Women's wear","Men's wear","Both"]}), F('spec','Speciality','select',{opts:['Bridal','Indian festive','Western eveningwear','Partywear & co-ords','Menswear tailoring','Luxury casuals','Other']}), F('link','Instagram / website','url',{ph:'https://…'}), F('lookbook','Lookbook photos','file',{multi:1,full:1,hint:'Up to 10 images or a PDF',accept:'image/*,.pdf'}), F('msg','About your collection','textarea')], { submit:'Submit application' })}</div></div></section>`;
};

P.designer = () => {
  const d = byId(D.designers, location.hash.slice(1)) || D.designers[0];
  document.title = `${d.label} by ${d.name} — ${C.brand}`;
  return `
  ${phero(`${esc(d.label)}`, `${d.side === 'women' ? "Women's" : "Men's"} designer`, d.collection[0], `<a href="designers.html">Designers</a> / ${esc(d.label)}`)}
  <section class="band"><div class="wrap split" style="align-items:start">
    <div class="rv">${img(d.photo, { cls:'tall', cap:d.name })}</div>
    <div class="rv d1"><p class="kick">${esc(d.speciality)} ${tag(d.sample)}</p><h2>${esc(d.name)}</h2><p class="lead mut">${esc(d.bio)}</p>
      <div class="specs"><div><span class="k">Label</span>${esc(d.label)}</div><div><span class="k">City</span>${esc(d.city)}</div><div><span class="k">Category</span>${d.side === 'women' ? "Women's wear" : "Men's wear"}</div><div><span class="k">Styles</span>${d.styles.map(s => s[0].toUpperCase() + s.slice(1)).join(', ')}</div></div>
      <div class="btns"><button class="btn" data-denq="${d.id}">Enquire about this collection</button><a class="btn ghost on-ivy" href="${wa(`Hello, I am interested in the ${d.label} collection.`)}" rel="noopener">WhatsApp</a></div></div></div></section>
  <section class="band dark"><div class="wrap">${head('Collection', 'The <em>collection</em>', `<span class="note">${d.collection.length} looks</span>`)}<div class="mas" data-lbg>${d.collection.map(g => `<a class="it hov" data-lb="${esc(g)}" href="#">${img(g, { cap:d.label })}</a>`).join('')}</div>
    ${d.runway?.length ? `<div style="margin-top:56px"><p class="kick">On the runway</p><div class="grid g3" data-lbg>${d.runway.map(g => `<a class="hov" data-lb="${esc(g)}" href="#">${img(g, { cap:'Runway' })}</a>`).join('')}</div></div>` : ''}</div></section>
  <section class="band"><div class="wrap">${head('More labels', 'Other <em>designers</em>')}<div class="grid g4">${D.designers.filter(x => x.id !== d.id && x.side === d.side).slice(0, 4).map(designerCard).join('')}</div></div></section>`;
};

P.careers = () => `
  ${phero('Careers <em>&amp; castings</em>', 'Careers', 8117820)}
  <section class="band"><div class="wrap"><div class="trust" style="font-size:16px">✦ <b>${t('We never charge for job applications.')}</b> Anyone asking you to pay to apply in our name is not from Ploúsios — please report it to us.</div>
    ${head('Open roles', 'Job <em>board</em>', `<div class="chips" id="jf" style="margin:0">${['All','Full-time','Freelance','Per-show','Internship'].map((l,i) => `<button class="chip${i ? '' : ' on'}" data-f="${l.toLowerCase()}">${l}</button>`).join('')}</div>`)}
    <div id="jobs">${D.jobs.map((j,i) => `<div class="job rv" data-tags="${esc(j.type.toLowerCase())}"><div><h4>${esc(j.role)} ${tag(j.sample)}</h4></div><div><span class="k">City</span>${esc(j.city || C.city || 'To be confirmed')}</div><div><span class="k">Type</span>${esc(j.type)}</div><div><span class="k">${j.pay ? 'Pay' : 'Apply by'}</span>${esc(j.pay || fmtDate(j.deadline, { day:'numeric', month:'short' }))}${j.pay ? `<br><span class="note">Apply by ${fmtDate(j.deadline, { day:'numeric', month:'short' })}</span>` : ''}</div><div><button class="btn sm" data-apply="${i}">Apply Now</button></div></div>`).join('')}</div></div></section>
  <section class="band dark"><div class="wrap split" style="align-items:start"><div><p class="kick">Calendar</p><h2>Open castings <em>&amp; auditions</em></h2><p class="lead mut">Walk-ins welcome. Bring a photo ID, heels or formal shoes, and fitted plain clothes.</p></div>
    <div class="cal">${D.castings.map(c => { const dt = new Date(c.date); return `<div class="rv" style="border-color:rgba(201,168,106,.3)"><div class="d" style="border-color:rgba(201,168,106,.3)"><b>${dt.getDate()}</b><span>${dt.toLocaleDateString('en-IN', { month:'short' })}</span></div><div><h4 style="margin:0 0 4px">${esc(c.title)} ${tag(c.sample)}</h4><span class="mut">${esc(c.place)} · ${dt.toLocaleDateString('en-IN', { weekday:'long' })}</span></div></div>`; }).join('')}</div></div></section>
  <section class="band" id="register"><div class="wrap split" style="align-items:start"><div><p class="kick">Talent registration</p><h2>Join the <em>Ploúsios network</em></h2><p class="lead mut">Models, designers, makeup artists, stylists, photographers, videographers, choreographers and crew — register once and we will contact you when a matching role opens.</p></div>
    <div class="formbox">${form('Talent registration', [...baseContact.slice(0,2), F('email','Email','email',{req:1}), F('city','City','text',{req:1}), F('role','I am a','select',{req:1,opts:['Model','Fashion designer','Makeup artist','Hair stylist','Photographer','Videographer','Choreographer','Event coordinator','Intern','Other']}), F('exp','Experience','select',{opts:['Fresher','Under 1 year','1 – 3 years','3 – 5 years','5+ years']}), F('link','Portfolio / Instagram link','url',{full:1,ph:'https://…'}), F('resume','Resume or portfolio','file',{full:1,accept:'.pdf,.doc,.docx,image/*',multi:1}), F('msg','About you','textarea')], { submit:'Submit application' })}</div></div></section>`;

P.gallery = () => `
  ${phero('The <em>gallery</em>', 'Gallery', 12850125)}
  <section class="band"><div class="wrap"><div class="chips" id="gf">${[['all','All'],['shows','Shows'],['shoots','Shoots'],['models','Models'],['designers','Designers'],['events','Events'],['bts','Behind the Scenes']].map(([v,l],i) => `<button class="chip${i ? '' : ' on'}" data-f="${v}">${l}</button>`).join('')}</div>
    <div class="mas" data-lbg id="gal">${D.gallery.map(g => `<a class="it hov" data-lb="${esc(g.img)}" data-tags="${g.cat}" href="#" aria-label="Open photo">${img(g.img, { cap:g.cat })}</a>`).join('')}</div></div></section>
  <section class="band dark"><div class="wrap">${head('Film', 'Video <em>highlights</em>')}<div class="grid g3">${D.videos.map(v => `<a class="vid hov" href="${esc(v.url || ig)}" rel="noopener">${img(v.poster, { cls:'wide', cap:v.title })}<span class="play">${I.play}</span><h4 style="margin-top:12px">${esc(v.title)}</h4></a>`).join('')}</div></div></section>`;

P.testimonials = () => `
  ${phero('Kind <em>words</em>', 'Testimonials', 13192083)}
  <section class="band"><div class="wrap"><p class="lead mut" style="margin-bottom:40px">Reviews from the models, designers, clients and sponsors we have worked with — in their own words.</p><div class="grid g2">${D.testimonials.map(x => `<div class="rv">${x.video ? `<a class="vid hov" href="${esc(x.video)}" rel="noopener" style="margin-bottom:14px">${img(x.poster || 3779072, { cls:'wide', cap:x.name })}<span class="play">${I.play}</span></a>` : ''}${tCard(x)}</div>`).join('')}</div></div></section>
  <section class="band ivy2" id="share"><div class="wrap split" style="align-items:start"><div><p class="kick">Worked with us?</p><h2>Share your <em>experience</em></h2><p class="lead mut">We publish reviews with your permission. You can also send a short video on WhatsApp.</p></div>
    <div class="formbox">${form('Testimonial', [baseContact[0], F('role','I worked with Ploúsios as a','select',{req:1,opts:['Model','Designer','Client','Sponsor','Crew']}), baseContact[1], F('msg','Your review','textarea',{req:1}), F('ok','May we publish it with your name?','select',{req:1,opts:['Yes','Yes, first name only','No, private feedback']})], { submit:'Send review' })}</div></div></section>`;

P.blog = () => {
  const cats = ['All', ...new Set(D.posts.map(p => p.cat))];
  return `${phero('News <em>&amp; journal</em>', 'Blog', 3779072)}
  <section class="band"><div class="wrap"><div class="chips" id="bf">${cats.map((c,i) => `<button class="chip${i ? '' : ' on'}" data-f="${esc(c.toLowerCase())}">${esc(c)}</button>`).join('')}</div>
    <div class="grid g3" id="posts">${[...D.posts].sort((a,b) => b.date.localeCompare(a.date)).map(p => `<a class="card hov rv" href="post.html#${p.id}" data-tags="${esc(p.cat.toLowerCase())}">${img(p.img, { cls:'wide', cap:p.title })}<p class="kick" style="margin-bottom:8px">${esc(p.cat)} · ${fmtDate(p.date, { day:'numeric', month:'short', year:'numeric' })}</p><h3>${esc(p.title)} ${tag(p.sample)}</h3><p class="mut">${esc(p.excerpt)}</p><span class="link">Read ${I.arr}</span></a>`).join('')}</div></div></section>`;
};
P.post = () => {
  const p = byId(D.posts, location.hash.slice(1)) || D.posts[0];
  document.title = `${p.title} — ${C.brand}`;
  return `${phero(esc(p.title), p.cat, p.img, `<a href="blog.html">Blog</a>`)}
  <section class="band"><div class="wrap"><article class="article"><p class="kick">${fmtDate(p.date)} ${tag(p.sample)}</p><p class="lead">${esc(p.excerpt)}</p>${p.body}<hr class="rule" style="margin:40px 0"><div class="btns"><a class="btn" href="${wa('Hello! I read "' + p.title + '" on your website.')}" rel="noopener">Ask us on WhatsApp</a><a class="link" style="align-self:center" href="blog.html">All posts ${I.arr}</a></div></article></div></section>`;
};

P.contact = () => `
  ${phero('Let\'s <em>talk</em>', 'Contact', 9850072)}
  <section class="band"><div class="wrap split" style="align-items:start">
    <div><p class="kick">Reach us</p><h2>Ploúsios <em>Production</em></h2>
      <div class="contact-rows" style="margin:28px 0">
        <div><span class="k">Phone</span><a href="${tel}">${esc(C.phone)}</a></div>
        <div><span class="k">WhatsApp</span><a href="${wa('Hello Ploúsios Production!')}" rel="noopener">${esc(C.phone)} — chat now</a></div>
        ${C.email ? `<div><span class="k">Email</span><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></div>` : ''}
        ${C.address ? `<div><span class="k">Studio</span><span>${esc(C.address)}</span></div>` : ''}
        ${C.mapsLink ? `<div><span class="k">Location</span><a href="${esc(C.mapsLink)}" rel="noopener">Find us on Google Maps ${I.arr}</a></div>` : ''}
        <div><span class="k">Instagram</span><a href="${esc(ig)}" rel="noopener">${esc(C.instagramHandle || 'Follow us')}</a></div>
        <div><span class="k">Hours</span><span>${esc(C.officeHours)}</span></div></div>
      <div class="mapbox">${C.address ? `<iframe title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(C.address)}&output=embed"></iframe>` : `<div><p class="it" style="font-size:24px;margin:0 0 6px">Studio visits by appointment</p><p class="mut" style="margin:0 0 20px">${C.mapsLink ? 'Directions, photos and reviews are on our Google listing.' : 'Message us on WhatsApp for the address.'}</p>${C.mapsLink ? `<a class="btn" href="${esc(C.mapsLink)}" rel="noopener">Open in Google Maps</a>` : ''}</div>`}</div></div>
    <div class="formbox" id="enquiry"><h3>Send an enquiry</h3><p class="mut">Bookings, castings, collaborations and events.</p>${form('Enquiry', [...baseContact, F('iam','I am a','select',{req:1,opts:['Model','Designer','Client','Sponsor']}), F('service','Service','select',{opts:['Model booking','Photoshoot','Fashion show','Event production','Designer showcase','Sponsorship','Careers','Other']}), F('msg','Message','textarea',{req:1})])}</div>
  </div></section>`;

P.faq = () => `
  ${phero('Questions, <em>answered</em>', 'FAQ', 13057841)}
  <section class="band"><div class="wrap split" style="align-items:start"><div><p class="kick">FAQ</p><h2>Everything you <em>wanted to ask</em></h2><p class="lead mut">Still unsure? Message us — a real person replies.</p><div class="btns"><a class="btn" href="${wa('Hello! I have a question.')}" rel="noopener">Ask on WhatsApp</a></div></div>
    <div class="faq">${D.faqs.map((f,i) => `<details${i ? '' : ' open'}><summary>${esc(f.q)}</summary><div>${esc(f.a)}</div></details>`).join('')}</div></div></section>
  ${ctaSmall()}`;

/* ---------- behaviours ---------- */
const PAL = [['#3b1219','#7a2a33'],['#10261f','#2f5a47'],['#3a2c18','#8a6a35'],['#161a2b','#3a4670'],['#2e1a22','#7d4a5a'],['#1d1d1b','#5a5244']];
function artify(ph) {
  if (!ph || ph.classList.contains('noimg')) return;
  ph.classList.add('noimg');
  const cap = ph.dataset.cap || 'P'; let h = 0; for (const ch of cap) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const [a, b] = PAL[h % PAL.length]; ph.style.setProperty('--a', a); ph.style.setProperty('--b', b);
  if (!ph.querySelector('.art')) ph.insertAdjacentHTML('beforeend', `<span class="art" aria-hidden="true">${esc((cap.match(/[A-Za-zÀ-ÿ]/) || ['P'])[0].toUpperCase())}</span>`);
}
function bindImgs(root = document) {
  $$('.ph img', root).forEach(im => {
    const ok = () => im.classList.add('ld'), bad = () => artify(im.closest('.ph'));
    if (im.complete) { im.naturalWidth ? ok() : bad(); }
    im.addEventListener('load', ok); im.addEventListener('error', bad);
  });
}
function filterize(chipsSel, itemsSel, after) {
  const box = $(chipsSel); if (!box) return;
  box.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', box).forEach(c => c.classList.toggle('on', c === b));
    const f = b.dataset.f;
    $$(itemsSel).forEach(it => it.classList.toggle('hide', !(f === 'all' || (it.dataset.tags || '').split(' ').includes(f))));
    after && after(f);
  });
}
function schema() {
  const org = { '@context':'https://schema.org', '@type':'Organization', name:C.brand, url:C.siteUrl, slogan:C.tagline, telephone:C.phone, description:`Fashion, modeling, photoshoot and events production house ${where}.`, sameAs:[C.instagram, C.youtube, C.facebook].filter(Boolean) };
  if (C.email) org.email = C.email;
  if (C.mapsLink) org.hasMap = C.mapsLink;
  if (C.address) org.address = { '@type':'PostalAddress', streetAddress:C.address, addressLocality:C.city, addressCountry:'IN' };
  const out = [org];
  if (PAGE === 'faq') out.push({ '@context':'https://schema.org', '@type':'FAQPage', mainEntity:D.faqs.map(f => ({ '@type':'Question', name:f.q, acceptedAnswer:{ '@type':'Answer', text:f.a } })) });
  if (PAGE === 'events' || PAGE === 'home') D.events.filter(e => e.upcoming).forEach(e => out.push({ '@context':'https://schema.org', '@type':'Event', name:e.title, startDate:e.date, eventStatus:'https://schema.org/EventScheduled', image:src(e.poster,1200), location:{ '@type':'Place', name:e.venue || 'To be announced', address:e.city || C.city || 'India' }, organizer:{ '@type':'Organization', name:C.brand, url:C.siteUrl }, ...(e.price ? { offers:{ '@type':'Offer', price:e.price, priceCurrency:'INR', availability:'https://schema.org/InStock' } } : {}) }));
  out.forEach(o => { const s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(o); document.head.appendChild(s); });
}
function loadRazorpay() { return new Promise((res, rej) => { if (window.Razorpay) return res(); const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
async function buyPass(ev) {
  if (C.razorpayKey) {
    try { await loadRazorpay(); new window.Razorpay({ key:C.razorpayKey, amount:(ev.price || 0) * 100, currency:'INR', name:C.brand, description:`Entry pass — ${ev.title}`, theme:{ color:'#C9A86A' }, handler:r => openModal(`<div class="thanks"><div class="mk">✓</div><h3>Payment received.</h3><p>Your entry pass for ${esc(ev.title)} is confirmed. Payment ID: ${esc(r.razorpay_payment_id)}</p><a class="btn" href="${wa('Entry pass confirmed for ' + ev.title + '. Payment ID ' + r.razorpay_payment_id)}">Get pass on WhatsApp</a></div>`) }).open(); return; } catch (e) {}
  }
  openModal(`<p class="kick">Entry pass</p><h3>${esc(ev.title)}</h3><p class="mut">${fmtDate(ev.date)}${ev.price ? ` · ₹${ev.price} per pass` : ''}. Reserve now and we will send payment details and your pass on WhatsApp.</p>${form('Entry pass request', [...baseContact, F('event','Event','text',{val:ev.title}), F('qty','Number of passes','number',{req:1,min:1,max:20,val:'1'})], { submit:'Reserve passes' })}`);
}
function behaviours() {
  bindImgs();
  // header
  const hdr = $('#hdr'), solid = () => hdr.classList.toggle('solid', scrollY > 40 || $('#menu').classList.contains('open'));
  addEventListener('scroll', solid, { passive:true }); solid();
  $('#burger').addEventListener('click', e => { const o = $('#menu').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; solid(); });
  $('#lang').addEventListener('click', () => { try { localStorage.setItem('pp_lang', LANG === 'hi' ? 'en' : 'hi'); } catch (e) {} location.reload(); });
  // scroll progress
  document.body.insertAdjacentHTML('beforeend', '<div id="prog" aria-hidden="true"></div>');
  const pr = $('#prog'); const prog = () => { const m = document.documentElement.scrollHeight - innerHeight; pr.style.transform = `scaleX(${m > 0 ? scrollY / m : 0})`; };
  addEventListener('scroll', prog, { passive:true }); prog();
  // soft page transitions
  document.addEventListener('click', e => {
    const l = e.target.closest('a[href]'); if (!l || e.defaultPrevented || e.metaKey || e.ctrlKey || l.target) return;
    const h = l.getAttribute('href'); if (!/^[\w-]+\.html(#.*)?$/.test(h) || h.split('#')[0] === location.pathname.split('/').pop()) return;
    e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = h, 320);
  });
  addEventListener('pageshow', () => document.body.classList.remove('leaving'));
  // loader
  const ld = $('#loader'); if (ld) setTimeout(() => { ld.classList.add('done'); setTimeout(() => ld.remove(), 900); }, 1500);
  // reveal
  observeRv();
  // counters
  const co = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; co.unobserve(e.target); const el = e.target, n = +el.dataset.count, t0 = performance.now(); const step = now => { const p = Math.min(1, (now - t0) / 1800); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + (p === 1 ? '+' : ''); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }), { threshold:.4 });
  $$('[data-count]').forEach(el => co.observe(el));
  // countdowns
  const cds = $$('[data-cd]'); const tick = () => cds.forEach(c => { const d = new Date(c.dataset.cd) - Date.now(); if (d <= 0) { c.innerHTML = '<div style="grid-column:1/-1"><b style="font-size:28px">Now live</b></div>'; return; } const v = [d / 864e5, d / 36e5 % 24, d / 6e4 % 60, d / 1e3 % 60].map(x => String(Math.floor(x)).padStart(2, '0')); $$('b', c).forEach((b, i) => b.textContent = v[i]); });
  if (cds.length) { tick(); setInterval(tick, 1000); }
  // hero slideshow
  const slides = $$('.hero .slide'), dots = $$('.hero .dots button'); let si = 0, timer;
  const go = i => { si = (i + slides.length) % slides.length; slides.forEach((s, k) => s.classList.toggle('on', k === si)); dots.forEach((d, k) => d.classList.toggle('on', k === si)); };
  if (slides.length > 1) { const auto = () => { clearInterval(timer); timer = setInterval(() => go(si + 1), 6000); }; auto(); dots.forEach((d, k) => d.addEventListener('click', () => { go(k); auto(); })); }
  // parallax
  const pars = $$('[data-par]'), rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  if (pars.length && !rm) { let q = false; const par = () => { q = false; pars.forEach(p => { const r = p.parentElement.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; p.style.transform = `translate3d(0,${(r.top * -0.18).toFixed(1)}px,0) scale(1.12)`; }); }; addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(par); } }, { passive:true }); par(); }
  // rails
  document.addEventListener('click', e => { const b = e.target.closest('[data-rail]'); if (!b) return; const r = $('#' + b.dataset.rail); r.scrollBy({ left:+b.dataset.dir * r.clientWidth * .8, behavior:'smooth' }); });
  $$('.rail').forEach(r => { r.tabIndex = 0; r.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); r.scrollBy({ left:(e.key === 'ArrowRight' ? 1 : -1) * r.clientWidth * .8, behavior:'smooth' }); } }); });
  // lightbox
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-lb]');
    if (a) { e.preventDefault(); const g = a.closest('[data-lbg]'); const items = g ? $$('[data-lb]', g).filter(x => !x.classList.contains('hide')) : [a]; lbOpen(items.map(x => x.dataset.lb), items.indexOf(a)); return; }
    const all = e.target.closest('[data-lbopen]'); if (all) { const g = $('[data-lbg]', all.parentElement); const items = $$('[data-lb]', g); lbOpen(items.map(x => x.dataset.lb), 0); }
  });
  $('#lb .x').addEventListener('click', lbClose);
  $('#lb .pv').addEventListener('click', () => { LB.i = (LB.i - 1 + LB.list.length) % LB.list.length; lbShow(); });
  $('#lb .nx').addEventListener('click', () => { LB.i = (LB.i + 1) % LB.list.length; lbShow(); });
  $('#lb').addEventListener('click', e => { if (e.target.id === 'lb') lbClose(); });
  const lbim = $('#lbph img'); lbim.addEventListener('load', () => lbim.classList.add('ld')); lbim.addEventListener('error', () => artify($('#lbph')));
  let tx = 0; $('#lb').addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive:true }); $('#lb').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) $(d < 0 ? '#lb .nx' : '#lb .pv').click(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') { lbClose(); closeModal(); } if ($('#lb').classList.contains('open')) { if (e.key === 'ArrowRight') $('#lb .nx').click(); if (e.key === 'ArrowLeft') $('#lb .pv').click(); } });
  $('#modal .x').addEventListener('click', closeModal); $('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
  // forms
  document.addEventListener('submit', e => { const f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); submitForm(f); });
  // page actions
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-register],[data-pass],[data-book],[data-comp],[data-apply],[data-denq],[data-pkg],[data-shoot]'); if (!b) return;
    const ds = b.dataset;
    if (ds.register) { const ev = byId(D.events, ds.register); openModal(`<p class="kick">Register as participant</p><h3>${esc(ev.title)}</h3><p class="mut">Models, designers and performers — register for auditions and participation. ${t('We never charge for job applications.')}</p>${form('Event participant registration', [...baseContact, F('event','Event','text',{val:ev.title}), F('as','Participating as','select',{req:1,opts:['Model','Designer','Pageant contestant','Performer','Volunteer']}), F('city','City','text',{req:1}), F('photo','Photo','file')], { submit:'Submit application' })}`); }
    if (ds.pass) buyPass(byId(D.events, ds.pass));
    if (ds.book) { const m = byId(D.models, ds.book); openModal(`<p class="kick">Book this model</p><h3>${esc(m.name)}</h3>${form('Model booking', [...baseContact, F('model','Model','text',{val:m.name}), F('project','Project','select',{req:1,opts:['Photoshoot','Fashion show','Ad film','Music video','Event appearance','Other']}), F('date','Date','date',{min:today()}), F('city','City','text'), F('msg','Brief','textarea')], { submit:'Send enquiry' })}`); }
    if (ds.comp) { const m = byId(D.models, ds.comp); if (m.compCard) { location.href = m.compCard; return; } openModal(`<div class="comp"><div>${img(m.cover, { cap:m.name })}</div><div class="side">${img(m.gallery[1] || m.cover, { cap:m.name, cls:'' })}${img(m.gallery[2] || m.cover, { cap:m.name })}</div><div class="info"><div><h3>${esc(m.name)}</h3>${esc(m.height)} · ${esc(m.measure)} · Eyes ${esc(m.eyes)} · Hair ${esc(m.hair)}</div><div style="text-align:right">${logo(30).replace('fill="currentColor"','fill="#111"')}<br>${esc(C.phone)}</div></div></div><div class="btns noprint" style="margin-top:18px"><button class="btn" id="pcomp">Print / save as PDF</button></div>`); $('#pcomp').addEventListener('click', () => { try { print(); } catch (x) {} }); }
    if (ds.apply) { const j = D.jobs[+ds.apply]; openModal(`<p class="kick">Apply now · ${esc(j.type)}</p><h3>${esc(j.role)}</h3><div class="trust">✦ ${t('We never charge for job applications.')}</div>${form('Job application', [...baseContact, F('role','Role','text',{val:j.role}), F('city','City','text',{req:1}), F('link','Portfolio / Instagram link','url',{ph:'https://…'}), F('resume','Resume or portfolio','file',{accept:'.pdf,.doc,.docx,image/*'})], { submit:'Submit application' })}`); }
    if (ds.denq) { const d = byId(D.designers, ds.denq); openModal(`<p class="kick">Collection enquiry</p><h3>${esc(d.label)}</h3>${form('Designer enquiry', [...baseContact, F('designer','Designer','text',{val:d.label}), F('need','Looking for','select',{opts:['Bridal / occasion wear','Custom order','Styling for a shoot','Runway collaboration','Retail / stockist']}), F('msg','Message','textarea')])}`); }
    if (ds.pkg) setTimeout(() => { const s = $('#book select[name=package]'); if (s) s.value = ds.pkg; }, 50);
    if (ds.shoot) setTimeout(() => { const s = $('#book select[name=shoot]'); if (s) s.value = ds.shoot; }, 50);
  });
  // filters
  filterize('#mf', '.msec .mcard', () => { let any = false; $$('.msec').forEach(s => { const v = $$('.mcard:not(.hide)', s).length; s.classList.toggle('hide', !v); any = any || v; }); $('#mempty').classList.toggle('hide', any); });
  filterize('#lf', '#lbk .it'); filterize('#gf', '#gal .it'); filterize('#bf', '#posts .card'); filterize('#jf', '#jobs .job');
  $$('.tab').forEach(tb => tb.addEventListener('click', () => { $$('.tab').forEach(x => x.classList.toggle('on', x === tb)); $$('.dpanel').forEach(p => p.classList.toggle('hide', p.dataset.side !== tb.dataset.tab)); }));
  if (['model','designer','post'].includes(PAGE)) addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
}

let io;
function observeRv() {
  if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin:'0px 0px -8% 0px' });
  $$('.rv:not(.in)').forEach(el => io.observe(el));
}
function render() { $('#main').innerHTML = (P[PAGE] || P.home)(); bindImgs($('#main')); $$('#main .rv').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('in'); }); if (io) observeRv(); }

document.documentElement.lang = LANG === 'hi' ? 'hi' : 'en';
chrome();
render();
behaviours();
schema();
if (location.hash && !['model','designer','post'].includes(PAGE)) setTimeout(() => { const el = document.getElementById(location.hash.slice(1)); el && el.scrollIntoView(); }, 200);
}
