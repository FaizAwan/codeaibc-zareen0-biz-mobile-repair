/* Phone Doctor: shared script for every page. Plain JavaScript, no build step. */
/* 1. Business details: change these first. Phone in international format without + (92 for Pakistan). */
const BUSINESS = {
  name: "Phone Doctor",
  city: "Karachi",
  whatsapp: '923001234567', // TODO: put the real WhatsApp number here
};
/* 2. Items and prices shown on the site (same order as on the pages). Numbers are rupees; text means "ask". */
const ITEMS = [["Screen replacement (from)", 4500], ["Battery replacement", 3200], ["Charging port", 1800], ["Water damage check", "Free"]];

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rs = n => 'Rs ' + Number(n).toLocaleString('en-PK');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wa = text => `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`;
$$('[data-wa]').forEach(a => { a.href = wa(`Assalam o alaikum ${BUSINESS.name}, I have a question.`); a.target = '_blank'; a.rel = 'noopener'; });
const pre = new URLSearchParams(location.search).get('item');
if (pre !== null) $$('select[name=item]').forEach(s => { s.value = pre; });

/* Reveal on scroll (Oil Motion: content settles in once, never re-animates) */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -10% 0px' }) : null;
$$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* Run a canvas animation only while it is on screen (saves battery) */
function loop(canvas, draw) {
  if (!canvas || reduce) return;
  const ctx = canvas.getContext('2d'); let on = false, t0 = performance.now();
  const fit = () => { const r = canvas.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); canvas.width = r.width * d; canvas.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
  fit(); addEventListener('resize', fit);
  new IntersectionObserver(([x]) => { on = x.isIntersecting; if (on) requestAnimationFrame(tick); }).observe(canvas);
  function tick(now) { if (!on) return; const r = canvas.getBoundingClientRect(); ctx.clearRect(0, 0, r.width, r.height); draw(ctx, r.width, r.height, (now - t0) / 1000); requestAnimationFrame(tick); }
}
const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

/* Day chips: the next days, labelled automatically */
$$('[data-days]').forEach(box => {
  const btns = $$('[data-day]', box);
  btns.forEach((b, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); b.dataset.date = d.toDateString(); b.textContent = d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }); });
  box.addEventListener('click', ev => { const b = ev.target.closest('[data-day]'); if (!b) return; btns.forEach(x => x.setAttribute('aria-pressed', x === b)); });
});
$$('[data-times]').forEach(box => box.addEventListener('click', ev => { const b = ev.target.closest('[data-time]'); if (!b) return; $$('[data-time]', box).forEach(x => x.setAttribute('aria-pressed', x === b)); }));
const picked = (root, attr) => { const b = $(`[${attr}][aria-pressed=true]`, root); return b ? (attr === 'data-day' ? b.dataset.date : b.dataset.time) : ''; };
function need(form, names) { for (const n of names) { const el = form.elements[n]; if (!el.value.trim()) { $('[data-err]', form).textContent = 'Please fill in ' + n + '.'; el.focus(); return false; } } $('[data-err]', form).textContent = ''; return true; }
function itemName(i) { return ITEMS[i] ? ITEMS[i][0] : ''; }

const book = $('[data-book]');
if (book) book.addEventListener('submit', ev => {
  ev.preventDefault(); if (!need(book, ['name', 'phone'])) return;
  const day = picked(book, 'data-day'), time = picked(book, 'data-time');
  if (!time) { $('[data-err]', book).textContent = 'Please choose a time.'; return; }
  const f = book.elements;
  open(wa(`Booking request for ${BUSINESS.name}\nService: ${itemName(f.item.value)}\nDay: ${day}\nTime: ${time}\nName: ${f.name.value}\nPhone: ${f.phone.value}` + (f.notes.value ? `\nNotes: ${f.notes.value}` : '')), '_blank', 'noopener');
});
const quote = $('[data-quote]');
if (quote) quote.addEventListener('submit', ev => {
  ev.preventDefault(); if (!need(quote, ['name', 'phone'])) return; const f = quote.elements;
  open(wa(`Quote request for ${BUSINESS.name}\nInterested in: ${itemName(f.item.value)}\nName: ${f.name.value}\nPhone: ${f.phone.value}\nCity: ${f.city.value}` + (f.notes.value ? `\nDetails: ${f.notes.value}` : '')), '_blank', 'noopener');
});

/* Signature (AnyMachine idea): two meshing gears turn as you scroll */
const gears = $$('[data-gear]');
if (gears.length && !reduce) addEventListener('scroll', () => gears.forEach(g => { g.style.transform = `rotate(${scrollY * .25 * Number(g.dataset.gear)}deg)`; }), { passive: true });
/* Price estimator */
const est = $('[data-est]');
if (est) { const go = () => { est.elements.total.value = rs((+est.elements.job.value || 0) * Math.max(1, +est.elements.n.value || 1)); }; est.addEventListener('input', go); go(); }
/* React Bits idea: the main buttons lean toward the pointer */
$$('.hero .btn').forEach(b => { b.addEventListener('pointermove', ev => { if (reduce) return; const r = b.getBoundingClientRect(); b.style.transform = `translate(${(ev.clientX - r.left - r.width / 2) * .15}px, ${(ev.clientY - r.top - r.height / 2) * .25}px)`; }); b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });
