/* Piousios admin — edits site content in the browser, then exports data.js */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone = o => JSON.parse(JSON.stringify(o));
let D; try { D = JSON.parse(localStorage.getItem('pp_data')); } catch (e) {} if (!D) D = clone(window.PP_DATA);
for (const k of Object.keys(window.PP_DATA)) if (!(k in D)) D[k] = clone(window.PP_DATA[k]);
if (!D.team) D.team = [{ role:'Founder & Creative Director', name:'', photo:'' }, { role:'Casting Director', name:'', photo:'' }, { role:'Head of Production', name:'', photo:'' }, { role:'Events Lead', name:'', photo:'' }];
const IMGKEYS = ['cover','photo','poster','img','founderPhoto','logo'], ARRIMG = ['gallery','collection','runway','heroSlides'];
const LONG = ['body','bio','blurb','quote','excerpt','a','text','founderQuote','meaning','bio'];
const thumb = v => !v ? '' : /^\d+$/.test(String(v)) ? `https://images.pexels.com/photos/${v}/pexels-photo-${v}.jpeg?auto=compress&cs=tinysrgb&w=120` : String(v);
const SECTIONS = [
  ['checklist','Launch checklist'],['config','Brand & contact'],['services','Services'],['stats','Stats counter'],['models','Models'],['designers','Designers'],['events','Events'],['jobs','Jobs'],['castings','Castings'],
  ['gallery','Gallery'],['videos','Videos'],['testimonials','Testimonials'],['instagram','Instagram posts'],['partners','Partners'],['team','Team'],['timeline','Timeline'],['posts','Blog'],['faqs','FAQ'],['export','Publish / export']];
const TITLE = x => x.by && x.url ? `${x.by} · ${x.url.replace(/^https?:\/\/(www\.)?instagram\.com/, '')}` : x.name || x.title || x.role || x.q || x.label || x.year || (x.img ? `Photo ${x.img} · ${x.cat}` : '') || 'Untitled';
let cur = 'checklist', editing = null;

function toast(m) { const t = $('#toast'); t.textContent = m; t.style.display = 'block'; clearTimeout(toast.t); toast.t = setTimeout(() => t.style.display = 'none', 2600); }
function save(msg = 'Saved — open the site in this browser to preview') { try { localStorage.setItem('pp_data', JSON.stringify(D)); toast(msg); } catch (e) { toast('Could not save: storage full. Use image links instead of uploads.'); } }

function gate() {
  let ok = false; try { ok = sessionStorage.getItem('pp_admin') === '1'; } catch (e) {}
  if (ok) return shell();
  $('#app').innerHTML = `<div class="gate"><form id="g"><img src="assets/img/logo-140.webp" alt="" style="height:110px;justify-self:center"><h2 style="font-size:34px">Piousios admin</h2><div class="fld dark"><label for="pc">Passcode</label><input id="pc" type="password" autocomplete="current-password" style="background:#151412;color:#fff;border-color:#333"></div><button class="btn">Enter</button><p class="note" style="color:#a39d92">Default passcode is set in data.js → config.adminPasscode.</p></form></div>`;
  $('#g').addEventListener('submit', e => { e.preventDefault(); if ($('#pc').value === D.config.adminPasscode) { try { sessionStorage.setItem('pp_admin', '1'); } catch (x) {} shell(); } else toast('Wrong passcode'); });
}

function shell() {
  $('#app').innerHTML = `<div class="ad"><nav class="side"><a class="brand" href="index.html" style="font:italic 26px var(--serif);color:var(--gold)">Piousios · admin</a>${SECTIONS.map(([k,l]) => { const arr = Array.isArray(D[k]) ? D[k] : null; const n = arr ? arr.filter(x => x && x.sample).length : 0; return `<button data-s="${k}" class="${k === cur ? 'on' : ''}">${l}${n ? `<small>${n} sample</small>` : ''}</button>`; }).join('')}<span class="sp" style="flex:1"></span><a class="mini" href="index.html" style="display:grid;place-items:center;margin-top:10px">View site →</a></nav><div class="mainp" id="panel"></div></div>`;
  $$('.side button').forEach(b => b.addEventListener('click', () => { cur = b.dataset.s; editing = null; shell(); }));
  panel();
}

function panel() {
  const p = $('#panel');
  if (cur === 'checklist') return checklist(p);
  if (cur === 'export') return exporter(p);
  if (cur === 'config') { p.innerHTML = `<div class="bar"><h2>Brand & contact</h2></div>${editor(D.config, 'config')}`; return bindEditor(p, D.config, () => {}); }
  if (cur === 'stats') {
    p.innerHTML = `<div class="bar"><h2>Stats counter</h2></div><div class="ed">${D.stats.map((s,i) => `<div class="form" style="margin-bottom:10px"><div class="fld"><label>Label</label><input data-i="${i}" data-k="label" value="${esc(s.label)}"></div><div class="fld"><label>Number</label><input type="number" data-i="${i}" data-k="n" value="${s.n}"></div></div>`).join('')}<label class="chk fld"><input type="checkbox" id="ss" ${D.statsSample ? 'checked' : ''}> Show "sample figures" note</label><button class="btn" id="sv">Save</button></div>`;
    $('#sv').onclick = () => { $$('[data-i]', p).forEach(el => D.stats[el.dataset.i][el.dataset.k] = el.dataset.k === 'n' ? +el.value : el.value); D.statsSample = $('#ss').checked; save(); };
    return;
  }
  const arr = D[cur];
  if (editing != null) { const it = editing === 'new' ? blank(arr) : arr[editing]; p.innerHTML = `<div class="bar"><h2>${editing === 'new' ? 'Add new' : 'Edit'} · ${esc(TITLE(it))}</h2><button class="mini" id="back">← Back to list</button></div>${editor(it, cur)}`; $('#back').onclick = () => { editing = null; panel(); };
    return bindEditor(p, it, () => { if (editing === 'new') arr.unshift(it); editing = null; shell(); }); }
  p.innerHTML = `<div class="bar"><h2>${esc(SECTIONS.find(s => s[0] === cur)[1])}</h2><button class="mini gold" id="add">+ Add new</button></div>
    ${arr.some(x => x.sample) ? `<p class="note" style="margin-bottom:14px">Items marked Sample show a small "Sample" tag on the site. Use <b>Replace</b> to swap one for real content in one step.</p>` : ''}
    <div class="items">${arr.length ? arr.map((x,i) => { const im = x.cover || x.photo || x.poster || x.img || x.logo; return `<div class="row"><div class="th">${im ? `<img src="${esc(thumb(im))}" alt="">` : ''}</div><div><b>${esc(TITLE(x))}</b><span class="note">${x.sample ? '<span class="sample" style="background:#0b0b0b">Sample</span> ' : ''}${esc(x.city || x.cat || x.type || x.role || x.date || '')}</span></div><div class="acts">${x.sample ? `<button class="mini gold" data-rep="${i}">Replace</button>` : ''}<button class="mini" data-ed="${i}">Edit</button><button class="mini" data-up="${i}" aria-label="Move up">↑</button><button class="mini red" data-del="${i}">Delete</button></div></div>`; }).join('') : '<div class="empty-st">Nothing here yet.</div>'}</div>`;
  $('#add').onclick = () => { editing = 'new'; panel(); };
  p.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.ed) { editing = +d.ed; panel(); }
    if (d.rep) { const it = arr[+d.rep]; const keep = ['gender','tags','side','styles','type','cat','upcoming']; Object.keys(it).forEach(k => { if (keep.includes(k)) return; it[k] = Array.isArray(it[k]) ? [] : typeof it[k] === 'number' ? 0 : typeof it[k] === 'boolean' ? false : ''; }); it.sample = false; editing = +d.rep; panel(); toast('Cleared — fill in the real details and save'); }
    if (d.up && +d.up > 0) { const i = +d.up; [arr[i-1], arr[i]] = [arr[i], arr[i-1]]; save('Order saved'); panel(); }
    if (d.del) { const i = +d.del; b.textContent = 'Confirm?'; if (b.dataset.armed) { arr.splice(i, 1); save('Deleted'); shell(); } b.dataset.armed = 1; }
  };
}

function blank(arr) {
  const proto = arr[0] || {};
  const o = {}; for (const [k,v] of Object.entries(proto)) o[k] = Array.isArray(v) ? [] : typeof v === 'number' ? 0 : typeof v === 'boolean' ? false : '';
  if ('sample' in o) o.sample = false; if ('id' in o) o.id = '';
  if (cur === 'gallery' && !proto.img) Object.assign(o, { img:'', cat:'shows' });
  if (cur === 'partners') Object.assign(o, { name:'', logo:'', url:'' });
  if (cur === 'instagram') Object.assign(o, { url:'', by:D.config.instagramHandle || '' });
  return o;
}

function editor(it, sec) {
  return `<form class="ed" id="edf">${Object.entries(it).map(([k,v]) => {
    const id = 'f_' + k, lab = k.replace(/([A-Z])/g, ' $1');
    if (typeof v === 'boolean') return `<label class="chk fld"><input type="checkbox" id="${id}" data-k="${k}" data-t="b" ${v ? 'checked' : ''}> ${esc(lab)}</label>`;
    if (Array.isArray(v)) return `<div class="fld"><label for="${id}">${esc(lab)} <span class="note">(one per line${ARRIMG.includes(k) ? ' — Pexels photo number, image path or URL' : ''})</span></label><textarea id="${id}" data-k="${k}" data-t="a">${esc(v.join('\n'))}</textarea>${ARRIMG.includes(k) ? `<div class="thumbs">${v.map(x => `<img src="${esc(thumb(x))}" alt="">`).join('')}</div><input type="file" accept="image/*" multiple data-add="${k}" style="margin-top:8px">` : ''}</div>`;
    if (typeof v === 'number') return `<div class="fld"><label for="${id}">${esc(lab)}</label><input id="${id}" type="number" data-k="${k}" data-t="n" value="${v}"></div>`;
    const long = LONG.includes(k) || String(v).length > 90;
    return `<div class="fld"><label for="${id}">${esc(lab)}${IMGKEYS.includes(k) ? ' <span class="note">(Pexels photo number, image path or URL — or upload)</span>' : ''}</label>${long ? `<textarea id="${id}" data-k="${k}">${esc(v)}</textarea>` : `<input id="${id}" data-k="${k}" value="${esc(v)}">`}${IMGKEYS.includes(k) ? `<div class="thumbs">${v ? `<img src="${esc(thumb(v))}" alt="">` : ''}</div><input type="file" accept="image/*" data-up1="${k}">` : ''}</div>`;
  }).join('')}<div class="btns" style="margin-top:10px"><button class="btn" type="submit">Save</button></div><p class="note">Uploads are stored inside the data file and should stay small (under ~300 KB each). For the live site, put photos in assets/img/ and type the path, e.g. assets/img/aanya-1.webp</p></form>`;
}
function readFile(f) { return new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(f); }); }
function bindEditor(p, it, done) {
  const f = $('#edf', p);
  $$('[data-up1]', f).forEach(inp => inp.addEventListener('change', async () => { if (!inp.files[0]) return; if (inp.files[0].size > 400e3) toast('Large image — consider compressing it first'); $(`[data-k="${inp.dataset.up1}"]`, f).value = await readFile(inp.files[0]); }));
  $$('[data-add]', f).forEach(inp => inp.addEventListener('change', async () => { const ta = $(`[data-k="${inp.dataset.add}"]`, f); for (const file of inp.files) ta.value = (ta.value ? ta.value + '\n' : '') + await readFile(file); }));
  f.addEventListener('submit', e => {
    e.preventDefault();
    $$('[data-k]', f).forEach(el => { const k = el.dataset.k, tp = el.dataset.t;
      if (tp === 'b') it[k] = el.checked; else if (tp === 'n') it[k] = +el.value;
      else if (tp === 'a') it[k] = el.value.split('\n').map(s => s.trim()).filter(Boolean).map(s => /^\d+$/.test(s) ? +s : s);
      else it[k] = el.value; });
    if ('id' in it && !it.id) it.id = (it.name || it.title || it.label || 'item').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if ('tags' in it && it.gender && !it.tags.includes(it.gender)) it.tags.unshift(it.gender);
    save(); done();
  });
}

function checklist(p) {
  const c = D.config, need = [['email','Email address'],['address','Studio address'],['city','City (used in SEO text)'],['instagram','Instagram link'],['instagramHandle','Instagram handle'],['bio','Instagram bio line'],['founderName','Founder name'],['founderPhoto','Founder photo'],['creditUrl','Alfa Solution link'],['formEndpoint','Form email endpoint (Web3Forms)'],['razorpayKey','Razorpay key (optional)'],['youtube','YouTube link'],['facebook','Facebook link']];
  const samples = ['models','designers','events','jobs','castings','timeline','posts'].map(k => [k, D[k].filter(x => x.sample).length]).filter(x => x[1]);
  const tests = D.testimonials.filter(x => x.quote).length;
  p.innerHTML = `<div class="bar"><h2>Launch checklist</h2></div>
  <div class="ck"><h3>Brand details</h3><ul>${need.map(([k,l]) => { const ok = c[k] && c[k] !== '#'; return `<li class="${ok ? 'ok' : 'todo'}">${ok ? '✓' : '○'} ${l}</li>`; }).join('')}<li class="${c.founderQuoteSample ? 'todo' : 'ok'}">${c.founderQuoteSample ? '○' : '✓'} Founder's own quote (untick "founder Quote Sample" in Brand & contact)</li><li class="${D.statsSample ? 'todo' : 'ok'}">${D.statsSample ? '○' : '✓'} Real numbers in the stats counter</li><li class="${tests ? 'ok' : 'todo'}">${tests ? '✓' : '○'} Real testimonials (${tests} added)</li><li class="${D.partners.length ? 'ok' : 'todo'}">${D.partners.length ? '✓' : '○'} Partner / sponsor logos</li><li class="${c.adminPasscode !== 'piousios2026' ? 'ok' : 'todo'}">${c.adminPasscode !== 'piousios2026' ? '✓' : '○'} Change the admin passcode</li></ul></div>
  <div class="ck"><h3>Registrations &amp; enquiries</h3><p>Model registrations and enquiries arrive on WhatsApp (${esc(c.phone)})${c.formEndpoint ? ' and by email via your form service' : ' — connect Web3Forms in Brand &amp; contact (formEndpoint + formAccessKey) to also receive them, with photos, at ' + esc(c.email || 'your email')}. This panel edits website content; it does not store applicants.</p></div>
  <div class="ck"><h3>Sample content still on the site</h3>${samples.length ? `<ul>${samples.map(([k,n]) => `<li class="todo">○ ${n} sample ${k} — <a href="#" data-go="${k}" style="color:var(--gold)">replace</a></li>`).join('')}</ul>` : '<p class="ok">✓ None — everything is real.</p>'}</div>`;
  p.onclick = e => { const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); cur = a.dataset.go; shell(); } };
}

function exporter(p) {
  const js = `/* Piousios Production — site content. Exported from admin on ${new Date().toLocaleString('en-IN')} */\nwindow.PP_DATA = ${JSON.stringify(D, null, 2)};\n`;
  p.innerHTML = `<div class="bar"><h2>Publish / export</h2></div><div class="ed"><p>Your edits are saved in <b>this browser only</b>. To put them on the live website for everyone, download the new <code>data.js</code> and upload it to <code>assets/js/data.js</code> on your hosting (or send it to Alfa Solution).</p>
    <div class="btns" style="margin:18px 0"><button class="btn" id="dl">Download data.js</button><button class="btn ghost on-ivy" id="cp">Copy to clipboard</button><button class="mini red" id="rs">Discard my edits</button></div>
    <div class="fld"><label for="code">data.js</label><textarea class="code" id="code" readonly>${esc(js)}</textarea></div>
    <div class="fld" style="margin-top:20px"><label for="imp">Import — paste a data.js or JSON here</label><textarea class="code" id="imp" style="min-height:120px"></textarea></div><button class="mini" id="im">Import</button></div>`;
  $('#dl').onclick = () => { try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([js], { type:'text/javascript' })); a.download = 'data.js'; a.click(); } catch (e) { toast('Download blocked here — use Copy'); } };
  $('#cp').onclick = async () => { try { await navigator.clipboard.writeText(js); toast('Copied'); } catch (e) { $('#code').select(); toast('Select-all done — press Ctrl/Cmd+C'); } };
  $('#rs').onclick = e => { if (e.target.dataset.armed) { try { localStorage.removeItem('pp_data'); } catch (x) {} D = clone(window.PP_DATA); toast('Edits discarded'); shell(); return; } e.target.dataset.armed = 1; e.target.textContent = 'Click again to confirm'; };
  $('#im').onclick = () => { try { const raw = $('#imp').value.trim().replace(/^[\s\S]*?window\.PP_DATA\s*=\s*/, '').replace(/;\s*$/, ''); D = JSON.parse(raw); save('Imported'); shell(); } catch (e) { toast('Could not read that — paste the whole file'); } };
}

gate();
}
