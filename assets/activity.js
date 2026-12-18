(() => {
  'use strict';

  const section = document.querySelector('[data-activity]');
  if (!section) return;

  // Vietnamese lives in the markup; English here. Follows the page language set by profile.js.
  const EN = {
    actEyebrow: 'On the floor',
    actHeading: 'Activity photos',
    actSub: 'Corporate training programmes and S-PEAK classes facilitated directly by Nam Nguyen.',
    actAll: 'All',
    actCorp: 'Corporate training',
    actSpeak: 'S-PEAK classes',
    actGroupAria: 'Filter photos by programme type',
    actCloseAria: 'Close',
    actPrevAria: 'Previous photo',
    actNextAria: 'Next photo',
    actLightboxAria: 'Photo viewer',
    tagCorp: 'Corporate training',
    tagSpeak: 'S-PEAK class'
  };
  const VI = {};
  section.querySelectorAll('[data-act-i18n]').forEach((el) => {
    if (!(el.dataset.actI18n in VI)) VI[el.dataset.actI18n] = el.textContent;
  });
  document.querySelectorAll('[data-act-aria]').forEach((el) => {
    if (!(el.dataset.actAria in VI)) VI[el.dataset.actAria] = el.getAttribute('aria-label') || '';
  });
  const altVi = new Map();
  section.querySelectorAll('img[data-alt-en]').forEach((img) => altVi.set(img, img.alt));

  const applyLang = () => {
    const en = document.documentElement.lang === 'en';
    const dict = en ? EN : VI;
    section.querySelectorAll('[data-act-i18n]').forEach((el) => {
      const v = dict[el.dataset.actI18n];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-act-aria]').forEach((el) => {
      const v = dict[el.dataset.actAria];
      if (v !== undefined) el.setAttribute('aria-label', v);
    });
    altVi.forEach((vi, img) => { img.alt = en ? img.dataset.altEn : vi; });
  };
  new MutationObserver(applyLang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  applyLang();

  /* Filters */
  const chips = Array.from(section.querySelectorAll('[data-act-filter]'));
  const items = Array.from(section.querySelectorAll('[data-act-group]'));
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const g = chip.dataset.actFilter;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      items.forEach((it) => { it.hidden = g !== 'all' && it.dataset.actGroup !== g; });
    });
  });

  /* Lightbox with previous / next across the visible photos */
  const box = document.getElementById('activity-lightbox');
  if (!box || typeof box.showModal !== 'function') return;
  const bigImg = box.querySelector('img');
  const caption = box.querySelector('[data-act-caption]');
  let list = [];
  let index = 0;
  let lastTrigger = null;

  const show = (i) => {
    index = (i + list.length) % list.length;
    const it = list[index];
    const img = it.querySelector('img');
    bigImg.src = it.querySelector('button').dataset.full;
    bigImg.alt = img.alt;
    const strong = it.querySelector('figcaption strong');
    const tag = it.querySelector('figcaption span');
    caption.innerHTML = '';
    caption.append(strong ? strong.textContent : '');
    if (tag) {
      const s = document.createElement('span');
      s.textContent = tag.textContent;
      caption.append(s);
    }
  };

  items.forEach((it) => {
    it.querySelector('button').addEventListener('click', (event) => {
      list = items.filter((x) => !x.hidden);
      lastTrigger = event.currentTarget;
      show(list.indexOf(it));
      box.showModal();
    });
  });

  box.querySelector('[data-act-prev]').addEventListener('click', () => show(index - 1));
  box.querySelector('[data-act-next]').addEventListener('click', () => show(index + 1));
  box.querySelector('[data-act-close]').addEventListener('click', () => box.close());
  box.addEventListener('click', (event) => { if (event.target === box) box.close(); });
  box.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });
  box.addEventListener('close', () => {
    bigImg.removeAttribute('src');
    if (lastTrigger) lastTrigger.focus();
  });
})();
