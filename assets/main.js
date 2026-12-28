function enquiryUrl(d) {
  const lines = [
    `Hi, I'm ${d.name}. I'd like help planning an event.`,
    d.fns.length && `For: ${d.fns.join(', ')}`,
    d.date && `Date: ${d.date}`,
    d.city && `City or venue: ${d.city}`,
    d.guests && `Guests: ${d.guests}`,
    d.note && `Note: ${d.note}`,
  ].filter(Boolean);
  return 'https://wa.me/919999906557?text=' + encodeURIComponent(lines.join('\n'));
}

// Newest reels from our own server; the list in the page is the fallback.
async function showReels(box) {
  let ids = box.dataset.reels.split(',');
  for (const id of ids.filter((x) => /^[\w-]+$/.test(x))) {
    const f = document.createElement('iframe');
    f.src = `https://www.instagram.com/reel/${id}/embed/`;
    f.title = 'Instagram video by The Functions Empire';
    f.scrolling = 'no'; // a scrollbar would shrink the video and expose Instagram's white strip
    f.loading = 'lazy';
    f.allow = 'encrypted-media; picture-in-picture';
    f.allowFullscreen = true;
    const tile = document.createElement('div');
    const crop = document.createElement('div');
    const link = document.createElement('a');
    tile.className = 'reel';
    link.href = `https://www.instagram.com/reel/${id}/`;
    link.textContent = 'Watch on Instagram';
    crop.append(f);
    tile.append(crop, link);
    box.append(tile);
  }
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-reels]').forEach(showReels);
  // Hold each function panel once its end is on screen, so the next one slides over it.
  const panels = document.querySelectorAll('.fn');
  const setTops = () => panels.forEach((p) => { p.style.top = Math.min(76, document.documentElement.clientHeight - p.offsetHeight) + 'px'; });
  const sizes = new ResizeObserver(setTops);
  panels.forEach((p) => sizes.observe(p));
  addEventListener('resize', setTops);
  const menu = document.querySelector('.menu');
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') menu.open = false; });
  const form = document.getElementById('form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const get = (k) => (f.get(k) || '').trim();
    const name = form.elements.name;
    if (!get('name')) { name.value = ''; name.reportValidity(); return; }
    location.href = enquiryUrl({ name: get('name'), fns: f.getAll('fn'), date: get('date'), city: get('city'), guests: get('guests'), note: get('note') });
  });
}
if (typeof module !== 'undefined') module.exports = enquiryUrl;
