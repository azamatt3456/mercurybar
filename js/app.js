/* =====================================================================
   MERCURYBAR · один сайт: бар + кухня
   Рендер меню, фото, фильтры, «Мой заказ», QR-код
   ===================================================================== */
(function () {
  'use strict';

  const CFG = window.MERCURY_CONFIG;
  const DATA = window.MERCURY_MENU;
  const TRAY_KEY = 'mercurybar_tray_v1';

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const priceNum = (s) => parseInt(String(s).replace(/\D/g, ''), 10) || 0;
  const fmt = (n) => n.toLocaleString('ru-RU') + ' ₸';

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (_) {}
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) {}
    ta.remove();
    return ok;
  }

  /* ---------------------- Контакты и тексты ---------------------- */
  $$('[data-brand]').forEach((el) => { el.textContent = CFG.brand; });
  $$('[data-bar-name]').forEach((el) => { el.textContent = '«' + CFG.barName + '»'; });
  $$('[data-address]').forEach((el) => { el.textContent = CFG.city + ', ' + CFG.address; });
  $$('[data-hours]').forEach((el) => { el.textContent = CFG.hours; });
  $$('[data-map]').forEach((el) => { el.setAttribute('href', CFG.mapUrl); });
  $$('[data-phone]').forEach((el) => {
    const p = CFG.phones[Number(el.dataset.phone) || 0];
    if (p) { el.textContent = p.display; el.setAttribute('href', p.href); }
  });
  $$('[data-phone-href]').forEach((el) => {
    const p = CFG.phones[Number(el.dataset.phoneHref) || 0];
    if (p) el.setAttribute('href', p.href);
  });
  document.title = CFG.brand + ' — Бар «' + CFG.barName + '» · Бар и кухня | ' + CFG.city;

  /* ---------------------- Звёздный фон ---------------------- */
  (function starfield() {
    const canvas = $('#space-canvas');
    if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, stars = [], mx = 0, my = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.width = window.innerWidth * dpr;
      h = canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(160, Math.floor(window.innerWidth * window.innerHeight / 10000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 1.3 + 0.3,
        a: Math.random() * 0.5 + 0.15,
        s: Math.random() * 0.4 + 0.12,
        depth: Math.random() * 0.8 + 0.2
      }));
    }
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 18;
      my = (e.clientY / window.innerHeight - 0.5) * 18;
    }, { passive: true });
    let t = 0;
    function frame() {
      t += 0.01;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const st of stars) {
        st.y -= st.s;
        if (st.y < -2) { st.y = window.innerHeight + 2; st.x = Math.random() * window.innerWidth; }
        ctx.beginPath();
        ctx.arc(st.x - mx * st.depth, st.y - my * st.depth, st.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(170, 214, 255, ${(st.a * (0.7 + 0.3 * Math.sin(t * 2 + st.x))).toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    frame();
  })();

  /* ---------------------- Скролл / меню / reveal ---------------------- */
  const header = $('.site-header');
  const progress = $('.scroll-progress');
  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    header.classList.toggle('scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = $('.menu-toggle');
  const nav = $('.main-nav');
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('.nav-link', nav).forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.classList.remove('open');
  }));

  /* Всё содержимое уже в HTML и видно сразу — скрытие не требуется */

  /* ---------------------- Варианты цены ---------------------- */
  function getVariants(item) {
    if (Array.isArray(item.prices) && item.prices.length) return item.prices;
    if (String(item.price).includes('/')) {
      const parts = String(item.price).split('/').map((p) => p.trim());
      return parts.map((p) => ({ price: p }));
    }
    return [{ price: String(item.price) }];
  }
  const keyOf = (wingId, item, idx) => wingId + '|' + item.name + '|' + idx;

  /* ---------------------- Справочник всех позиций ---------------------- */
  const ALL_ITEMS = {};
  DATA.wings.forEach((wing) => wing.categories.forEach((cat) => cat.items.forEach((item) => {
    const variants = getVariants(item);
    variants.forEach((v, idx) => {
      ALL_ITEMS[keyOf(wing.id, item, idx)] = {
        name: item.name,
        wingId: wing.id,
        wingTitle: wing.title.replace('МЕРКУРИЙ — ', ''),
        category: cat.title,
        desc: item.desc || '',
        label: v.label || '',
        price: v.price,
        num: priceNum(v.price),
        vIdx: idx
      };
    });
  })));

  /* ---------------------- Переключатель Бар / Кухня / Всё ---------------------- */
  const modeWrap = $('#mode-switch');
  if (!modeWrap.children.length) {
    modeWrap.innerHTML = [
      { id: 'all', label: 'Всё меню', icon: '✦' },
      { id: 'bar', label: 'Бар', icon: '🍺' },
      { id: 'kitchen', label: 'Кухня', icon: '🍽' }
    ].map((m, i) => `<button type="button" class="mode-btn ${i === 0 ? 'active' : ''}" data-mode="${m.id}"><span>${m.icon}</span>${m.label}</button>`).join('');
  }

  let activeMode = 'all';
  modeWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.mode-btn');
    if (!btn) return;
    $$('.mode-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeMode = btn.dataset.mode;
    $$('.wing').forEach((w) => w.classList.toggle('hidden-mode', activeMode !== 'all' && w.dataset.wing !== activeMode));
    $$('.cat-pill').forEach((p) => p.classList.toggle('hidden', activeMode !== 'all' && p.dataset.wing !== activeMode));
    applyFilters();
  });

  /* ---------------------- Настроения и поиск ---------------------- */
  const moodsEl = $('#moods');
  if (!moodsEl.children.length) {
    moodsEl.innerHTML = DATA.moods.map((m, i) => `
      <button type="button" class="mood-btn ${i === 0 ? 'active' : ''}" data-mood="${esc(m.id)}">
        <span>${esc(m.icon)}</span>${esc(m.label)}
      </button>`).join('');
  }

  let activeMood = 'all';
  let query = '';
  $('#moods').addEventListener('click', (e) => {
    const btn = e.target.closest('.mood-btn');
    if (!btn) return;
    $$('.mood-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeMood = btn.dataset.mood;
    applyFilters();
  });
  $('#menu-search').addEventListener('input', (e) => {
    query = e.target.value.trim().toLowerCase();
    applyFilters();
  });

  /* ---------------------- Рендер крыльев и категорий ---------------------- */
  const menuRoot = $('#menu-root');
  if (!menuRoot.children.length) {
  menuRoot.innerHTML = DATA.wings.map((wing) => `
    <section class="wing reveal" id="${esc(wing.id)}" data-wing="${esc(wing.id)}">
      <div class="wing-head">
        <div>
          <div class="section-kicker">${esc(wing.kicker)}</div>
          <h2>${esc(wing.title)}</h2>
          <p>${esc(wing.headDesc)}</p>
        </div>
        <div class="wing-badge">☿ ${esc(wing.title)}</div>
      </div>
      ${wing.categories.map((cat) => {
        const catTags = cat.tags || [];
        return `
        <div class="menu-category reveal" id="cat-${esc(cat.id)}" data-wing="${esc(wing.id)}" data-cat="${esc(cat.id)}">
          <div class="category-banner">
            <img src="${esc(cat.photo)}" alt="${esc(cat.title)}" loading="lazy">
            <div class="category-banner-text">
              <div class="category-num">${esc(cat.num)}</div>
              <div class="category-titles">
                <h3>${esc(cat.title)}</h3>
                <p>${esc(cat.subtitle)}</p>
              </div>
            </div>
          </div>
          <div class="items-grid">
            ${cat.items.map((item) => {
              const variants = getVariants(item);
              const tags = Array.from(new Set(catTags.concat(item.tags || [])));
              const search = (wing.title + ' ' + cat.title + ' ' + item.name + ' ' + (item.desc || '') + ' ' + item.price + ' ' + (item.badges || []).join(' ')).toLowerCase();
              const photo = item.photo || cat.photo;
              return `
              <article class="item-card" data-search="${esc(search)}" data-moods="${esc(tags.join(','))}">
                <div class="item-thumb"><img src="${esc(photo)}" alt="${esc(item.name)}" loading="lazy"></div>
                <div class="item-main">
                  <div class="item-top">
                    <div>
                      <h4 class="item-name">${esc(item.name)}</h4>
                      ${(item.badges || []).length ? `<div class="item-badges">${item.badges.map((b) => `<span class="badge ${esc(b.toLowerCase())}">${esc(b)}</span>`).join('')}</div>` : ''}
                    </div>
                    <div class="item-price">${esc(item.price)} ₸</div>
                  </div>
                  ${item.desc ? `<p class="item-desc">${esc(item.desc)}</p>` : ''}
                  <div class="item-bottom">
                    ${variants.length === 1
                      ? `<span class="item-volume">${esc(variants[0].label || 'порция')}</span>
                         <button type="button" class="item-add" data-key="${esc(keyOf(wing.id, item, 0))}" aria-label="Добавить ${esc(item.name)}">+</button>`
                      : `<div class="variants">${variants.map((v, idx) => `
                           <button type="button" class="variant-btn" data-key="${esc(keyOf(wing.id, item, idx))}">
                             ${v.label ? esc(v.label) + ' · ' : ''}<b>${esc(v.price)} ₸</b> +
                           </button>`).join('')}</div>`}
                  </div>
                </div>
              </article>`;
            }).join('')}
          </div>
        </div>`;
      }).join('')}
    </section>`).join('');
  }

  /* Быстрая навигация по категориям */
  const catNav = $('#category-nav');
  if (!catNav.children.length) {
    catNav.innerHTML = DATA.wings.flatMap((wing) => wing.categories.map((cat) =>
      `<a class="cat-pill" href="#cat-${esc(cat.id)}" data-wing="${esc(wing.id)}">${esc(cat.num)} · ${esc(cat.title)}</a>`
    )).join('');
  }

  function applyFilters() {
    let visible = 0;
    $$('.menu-category').forEach((section) => {
      let n = 0;
      $$('.item-card', section).forEach((card) => {
        const moodOk = activeMood === 'all' || (card.dataset.moods || '').split(',').includes(activeMood);
        const searchOk = !query || (card.dataset.search || '').includes(query);
        const show = moodOk && searchOk;
        card.classList.toggle('hidden', !show);
        if (show) n++;
      });
      section.classList.toggle('empty', n === 0);
      visible += n;
    });
    $('#no-results').classList.toggle('show', visible === 0);
  }

  /* ---------------------- Галерея и лайтбокс ---------------------- */
  const galleryEl = $('#gallery-grid');
  if (!galleryEl.children.length) {
    galleryEl.innerHTML = DATA.gallery.map((g, i) => `
      <button type="button" class="gallery-tile reveal" data-img="${esc(g.photo)}" data-cap="${esc(g.caption)}" aria-label="Открыть фото: ${esc(g.caption)}">
        <img src="${esc(g.photo)}" alt="${esc(g.caption)}" loading="lazy">
        <span>${esc(g.caption)}</span>
      </button>`).join('');
  }

  const lightbox = $('#lightbox');
  galleryEl.addEventListener('click', (e) => {
    const tile = e.target.closest('.gallery-tile');
    if (!tile) return;
    $('#lightbox-img').src = tile.dataset.img;
    $('#lightbox-cap').textContent = tile.dataset.cap;
    lightbox.classList.add('open');
  });
  lightbox.addEventListener('click', () => lightbox.classList.remove('open'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });

  /* ---------------------- «Мой заказ» ---------------------- */
  let tray = [];
  try { tray = JSON.parse(localStorage.getItem(TRAY_KEY) || '[]'); } catch (_) { tray = []; }
  if (!Array.isArray(tray)) tray = [];
  tray = tray.filter((k) => ALL_ITEMS[k]);

  function saveTray() {
    try { localStorage.setItem(TRAY_KEY, JSON.stringify(tray)); } catch (_) {}
    renderTray();
  }
  function toggleItem(key) {
    const i = tray.indexOf(key);
    if (i === -1) {
      tray.push(key);
      const it = ALL_ITEMS[key];
      toast('Добавлено: ' + it.name + (it.label ? ' · ' + it.label : ''));
    } else {
      tray.splice(i, 1);
      toast('Убрано: ' + ALL_ITEMS[key].name);
    }
    saveTray();
  }

  function renderTray() {
    const count = tray.length;
    const total = tray.reduce((s, k) => s + ALL_ITEMS[k].num, 0);
    $$('[data-key]').forEach((btn) => {
      const on = tray.includes(btn.dataset.key);
      if (btn.classList.contains('item-add')) {
        btn.textContent = on ? '✓' : '+';
        btn.closest('.item-card').classList.toggle('in-tray', on);
      } else {
        btn.classList.toggle('in-tray', on);
      }
    });
    $('#tray-bar').classList.toggle('show', count > 0);
    $('#tray-count').textContent = String(count);
    $('#tray-total').textContent = fmt(total);
    $('#tray-body').innerHTML = count ? tray.map((k, idx) => {
      const it = ALL_ITEMS[k];
      return `
        <div class="tray-item">
          <div>
            <div class="tray-item-name">${esc(it.name)}${it.label ? ' · ' + esc(it.label) : ''}</div>
            <div class="tray-item-meta">${esc(it.wingTitle)} · ${esc(it.category)}</div>
          </div>
          <div class="tray-item-right">
            <span class="tray-item-price">${esc(it.price)} ₸</span>
            <button type="button" class="tray-remove" data-remove="${idx}" aria-label="Убрать">×</button>
          </div>
        </div>`;
    }).join('') : '<div class="tray-empty">Пока ничего не выбрано.<br>Нажмите «+» у понравившихся позиций.</div>';
    $('#tray-total-modal').textContent = fmt(total);
  }

  menuRoot.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-key]');
    if (btn) toggleItem(btn.dataset.key);
  });
  $('#tray-open').addEventListener('click', () => $('#tray-modal').classList.add('open'));
  $('#modal-close').addEventListener('click', () => $('#tray-modal').classList.remove('open'));
  $('#tray-modal').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-remove]');
    if (rm) { tray.splice(Number(rm.dataset.remove), 1); saveTray(); return; }
    if (e.target.id === 'tray-modal') $('#tray-modal').classList.remove('open');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') $('#tray-modal').classList.remove('open'); });

  $('#tray-copy').addEventListener('click', async () => {
    if (!tray.length) return toast('Сначала добавьте позиции');
    const lines = ['Бар «' + CFG.barName + '» — мой заказ:', ''];
    tray.forEach((k) => {
      const it = ALL_ITEMS[k];
      lines.push('• ' + it.name + (it.label ? ' (' + it.label + ')' : '') + ' — ' + it.price + ' ₸');
    });
    lines.push('', 'Итого ориентировочно: ' + fmt(tray.reduce((s, k) => s + ALL_ITEMS[k].num, 0)));
    toast(await copyText(lines.join('\n')) ? 'Список скопирован — покажите официанту' : 'Не удалось скопировать');
  });
  $('#tray-clear').addEventListener('click', () => { tray = []; saveTray(); toast('Заказ очищен'); });

  renderTray();
  applyFilters();

  /* ---------------------- QR-код в самом конце ---------------------- */
  function getSiteUrl() {
    let url = CFG.siteUrl;
    try {
      if (CFG.useCurrentUrlWhenHosted && /^https?:$/.test(location.protocol)
          && !/^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/.test(location.hostname)) {
        url = location.origin + location.pathname.replace(/[^/]*$/, '');
      }
      url = new URL(url).href;
    } catch (_) {}
    return url;
  }
  const SITE_URL = getSiteUrl();
  $('#qr-url').textContent = SITE_URL;

  const qrBox = $('#qr-box');
  let qr = null;
  try {
    qr = window.qrcode(0, 'M');
    qr.addData(SITE_URL, 'Byte');
    qr.make();
    /* Статический QR уже встроен в HTML; перегенерируем только при другом адресе */
    if (!qrBox.querySelector('svg') || SITE_URL !== 'https://mercurybar.kz/') {
      qrBox.innerHTML = qr.createSvgTag({
        cellSize: 8, margin: 4, scalable: true,
        alt: 'QR-код сайта ' + SITE_URL,
        title: CFG.brand + ' — QR-код'
      });
    }
  } catch (err) {
    console.error('QR generation failed:', err);
    if (!qrBox.querySelector('svg')) qrBox.textContent = 'QR: ' + SITE_URL;
  }

  $('#qr-download').addEventListener('click', () => {
    if (!qr) return toast('QR-код недоступен');
    const cell = 12, margin = 4, n = qr.getModuleCount();
    const size = (n + margin * 2) * cell;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = '#040a18';
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (qr.isDark(r, c)) ctx.fillRect((c + margin) * cell, (r + margin) * cell, cell, cell);
      }
    }
    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = 'mercurybar-qr.png';
    a.click();
    toast('QR-код сохранён');
  });
  $('#qr-copy').addEventListener('click', async () => {
    toast(await copyText(SITE_URL) ? 'Ссылка скопирована' : 'Не удалось скопировать');
  });
})();
