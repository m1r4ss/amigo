// Mobile menu
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

// Donation amount
const paySum = document.getElementById('paySum');
const payWhat = document.getElementById('payWhat');
document.querySelectorAll('.amount').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.amount').forEach((b) => {
      b.classList.remove('is-active');
      b.setAttribute('aria-checked', 'false');
    });
    btn.classList.add('is-active');
    btn.setAttribute('aria-checked', 'true');
    paySum.textContent = btn.dataset.sum;
    payWhat.textContent = btn.dataset.what;
  });
});

// Kaspi / bank tabs
document.querySelectorAll('.tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((t) => {
      t.classList.toggle('is-active', t === tab);
      t.setAttribute('aria-selected', t === tab);
    });
    document.querySelectorAll('.tab-pane').forEach((p) => {
      p.hidden = p.dataset.pane !== tab.dataset.tab;
    });
  });
});

// Copy bank details
document.querySelectorAll('[data-copy]').forEach((el) => {
  el.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(el.textContent.trim());
      el.classList.add('copied');
      setTimeout(() => el.classList.remove('copied'), 1500);
    } catch (e) { /* clipboard unavailable */ }
  });
});

// Pets carousel
const track = document.getElementById('petsTrack');
document.querySelectorAll('.arrow').forEach((a) => {
  a.addEventListener('click', () => {
    const card = track.querySelector('.pet');
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth;
    track.scrollBy({ left: step * Number(a.dataset.dir), behavior: 'smooth' });
  });
});
