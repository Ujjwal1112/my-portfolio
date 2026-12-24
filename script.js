/* ============================================================
   Ujjwal Shrestha — portfolio interactions
   Vanilla JS only · works as a static site on GitHub Pages
   ============================================================ */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const EMAIL = 'ujjwalshrestha317@gmail.com';
  const LINKEDIN = 'https://www.linkedin.com/in/ujjwal-shrestha-887427296';

  const store = {
    get(key) {
      try { return window.localStorage.getItem(key); } catch (e) { return null; }
    },
    set(key, value) {
      try { window.localStorage.setItem(key, value); } catch (e) { /* storage blocked */ }
    }
  };

  /* ---------- Footer year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2800);
  }

  /* ---------- Theme toggle ---------- */
  const themeBtn = $('#themeToggle');
  function applyTheme(theme) {
    root.dataset.theme = theme;
    const metaTheme = document.getElementById('metaTheme');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0b0b0c' : '#ffffff');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }
  function toggleTheme() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    store.set('us-theme-v2', next);
    toast(next === 'dark' ? 'Dark theme on' : 'Light theme on');
  }
  applyTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  /* ---------- Live Kathmandu clock (NPT) ---------- */
  const clockEls = $$('[data-clock]');
  let timeFormatter = null;
  try {
    timeFormatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', hour12: false
    });
  } catch (e) { timeFormatter = null; }
  function updateClock() {
    const text = timeFormatter
      ? timeFormatter.format(new Date())
      : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    clockEls.forEach(el => { el.textContent = text; });
  }
  updateClock();
  window.setInterval(updateClock, 20000);

  /* ---------- Mobile menu ---------- */
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.toggle('is-open', open);
    menuToggle.classList.toggle('is-active', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', open);
  }
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
    $$('a', mobileMenu).forEach(link => link.addEventListener('click', () => setMenu(false)));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1080 && mobileMenu.classList.contains('is-open')) setMenu(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------- Header state, scroll progress, scroll spy ---------- */
  const header = $('#siteHeader');
  const scrollBar = $('#scrollBar');
  const navLinks = $$('.desktop-nav .nav-link');
  const navTargets = navLinks
    .map(link => ({
      link,
      section: document.getElementById((link.getAttribute('href') || '').slice(1))
    }))
    .filter(item => item.section);
  let activeNavId = '';

  function updateOnScroll() {
    const y = window.scrollY || window.pageYOffset || 0;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (scrollBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;
      scrollBar.style.transform = `scaleX(${progress.toFixed(4)})`;
    }
    const probe = y + window.innerHeight * 0.35;
    let current = '';
    navTargets.forEach(({ link, section }) => {
      const top = section.getBoundingClientRect().top + y;
      if (top <= probe) current = (link.getAttribute('href') || '').slice(1);
    });
    if (current !== activeNavId) {
      activeNavId = current;
      navLinks.forEach(link => {
        const isActive = link.getAttribute('href') === '#' + current;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }
  }
  let scrollTicking = false;
  function requestScrollUpdate() {
    if (scrollTicking) return;
    scrollTicking = true;
    window.requestAnimationFrame(() => {
      scrollTicking = false;
      updateOnScroll();
    });
  }
  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate);
  updateOnScroll();

  /* ---------- Reveal on scroll + animated counters ---------- */
  const revealEls = $$('[data-reveal]');
  const counterEls = $$('[data-count]');
  function finalCounterText(el) {
    const target = parseFloat(el.dataset.count);
    if (isNaN(target)) return el.textContent;
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    return target.toFixed(decimals) + suffix;
  }
  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    if (isNaN(target)) return;
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    if (reduceMotion) { el.textContent = target.toFixed(decimals) + suffix; return; }
    const duration = 1300;
    const start = window.performance.now();
    el.textContent = (0).toFixed(decimals) + suffix;
    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (progress < 1) window.requestAnimationFrame(frame);
      else el.textContent = target.toFixed(decimals) + suffix;
    }
    window.requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counterEls.forEach(el => counterObserver.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
    counterEls.forEach(el => { el.textContent = finalCounterText(el); });
  }

  /* ---------- Hero mouse parallax ---------- */
  const hero = $('.hero');
  const heroVisual = $('#heroVisual');
  if (hero && heroVisual && finePointer && !reduceMotion) {
    let parallaxFrame = null;
    const pointer = { x: 0, y: 0 };
    const applyParallax = () => {
      parallaxFrame = null;
      heroVisual.style.setProperty('--ry', (pointer.x * 9).toFixed(2) + 'deg');
      heroVisual.style.setProperty('--rx', (-pointer.y * 7).toFixed(2) + 'deg');
      heroVisual.style.setProperty('--tx', (pointer.x * -14).toFixed(1) + 'px');
      heroVisual.style.setProperty('--ty', (pointer.y * -10).toFixed(1) + 'px');
    };
    hero.addEventListener('pointermove', (event) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
      pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
      if (!parallaxFrame) parallaxFrame = window.requestAnimationFrame(applyParallax);
    });
    hero.addEventListener('pointerleave', () => {
      pointer.x = 0;
      pointer.y = 0;
      ['--ry', '--rx', '--tx', '--ty'].forEach(prop => heroVisual.style.removeProperty(prop));
    });
  }

  /* ---------- Pointer spotlight on capability cards ---------- */
  if (finePointer) {
    $$('.spotlight').forEach(card => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const mx = ((event.clientX - rect.left) / rect.width) * 100;
        const my = ((event.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', mx.toFixed(1) + '%');
        card.style.setProperty('--my', my.toFixed(1) + '%');
      });
    });
  }

  /* ---------- Accessible tabs (cargo flow + experience roles) ---------- */
  function setupTabs(tabs, options = {}) {
    if (!tabs || !tabs.length) return null;
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const vertical = options.vertical === true;
    let current = tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
    if (current < 0) current = 0;

    function activate(index, moveFocus) {
      const total = tabs.length;
      current = ((index % total) + total) % total;
      tabs.forEach((tab, i) => {
        const selected = i === current;
        tab.classList.toggle('is-active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        const panel = panels[i];
        if (panel) {
          panel.classList.toggle('is-active', selected);
          if (selected) panel.removeAttribute('hidden');
          else panel.setAttribute('hidden', '');
        }
      });
      if (moveFocus) tabs[current].focus();
      if (typeof options.onChange === 'function') options.onChange(current, tabs[current]);
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(i));
      tab.addEventListener('keydown', (event) => {
        const nextKeys = vertical ? ['ArrowDown', 'ArrowRight'] : ['ArrowRight', 'ArrowDown'];
        const prevKeys = vertical ? ['ArrowUp', 'ArrowLeft'] : ['ArrowLeft', 'ArrowUp'];
        if (nextKeys.includes(event.key)) { event.preventDefault(); activate(current + 1, true); }
        else if (prevKeys.includes(event.key)) { event.preventDefault(); activate(current - 1, true); }
        else if (event.key === 'Home') { event.preventDefault(); activate(0, true); }
        else if (event.key === 'End') { event.preventDefault(); activate(tabs.length - 1, true); }
      });
    });

    activate(current, false);
    return { activate };
  }

  /* Cargo workflow tabs drive the waybill card */
  const flowTabs = $$('.flow-tab');
  const waybill = {
    status: $('#waybillStatus'),
    step: $('#waybillStep'),
    focus: $('#waybillFocus'),
    tool: $('#waybillTool'),
    dots: $$('.waybill-track span')
  };
  setupTabs(flowTabs, {
    onChange(index, tab) {
      if (waybill.status) waybill.status.textContent = tab.dataset.status || '';
      if (waybill.step) waybill.step.textContent = tab.dataset.step || '';
      if (waybill.focus) waybill.focus.textContent = tab.dataset.focus || '';
      if (waybill.tool) waybill.tool.textContent = tab.dataset.tool || '';
      waybill.dots.forEach((dot, i) => {
        dot.classList.toggle('is-done', i < index);
        dot.classList.toggle('is-current', i === index);
      });
    }
  });

  /* Experience role tabs */
  setupTabs($$('.exp-tab'), { vertical: true });

  /* ---------- Credentials filter ---------- */
  const filterBtns = $$('.filter-btn');
  const credCards = $$('.cred-card');
  const credCount = $('#credCount');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';
      filterBtns.forEach(other => {
        const active = other === btn;
        other.classList.toggle('is-active', active);
        other.setAttribute('aria-pressed', String(active));
      });
      let shown = 0;
      credCards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) {
          shown += 1;
          card.classList.add('is-visible');
          card.classList.remove('card-in');
          void card.offsetWidth; /* restart entrance animation */
          card.classList.add('card-in');
        }
      });
      if (credCount) credCount.textContent = shown + (shown === 1 ? ' item' : ' items');
    });
  });

  /* ---------- Copy email ---------- */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try { await navigator.clipboard.writeText(text); return true; } catch (e) { /* fall through */ }
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    textarea.remove();
    return ok;
  }
  async function copyEmail() {
    const ok = await copyText(EMAIL);
    toast(ok ? 'Email copied to clipboard' : 'Copy failed — ' + EMAIL);
  }
  $$('.copy-email').forEach(btn => {
    btn.addEventListener('click', () => { copyEmail(); });
  });

  /* ---------- Contact form → mailto draft (no backend needed) ---------- */
  const contactForm = $('#contactForm');
  if (contactForm) {
    const errorEl = $('#formError');
    const nameField = contactForm.elements.namedItem('name');
    const emailField = contactForm.elements.namedItem('email');
    const subjectField = contactForm.elements.namedItem('subject');
    const messageField = contactForm.elements.namedItem('message');

    function showFormError(message, field) {
      if (errorEl) { errorEl.textContent = message; errorEl.hidden = false; }
      if (field) {
        field.setAttribute('aria-invalid', 'true');
        if (typeof field.focus === 'function') field.focus();
      }
    }

    [nameField, emailField, subjectField, messageField].forEach(field => {
      if (!field) return;
      field.addEventListener('input', () => {
        field.removeAttribute('aria-invalid');
        if (errorEl && !errorEl.hidden) errorEl.hidden = true;
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = (nameField && nameField.value || '').trim();
      const email = (emailField && emailField.value || '').trim();
      const subjectInput = (subjectField && subjectField.value || '').trim();
      const message = (messageField && messageField.value || '').trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name) { showFormError('Please add your name.', nameField); return; }
      if (!emailValid) { showFormError('Please add a valid email address.', emailField); return; }
      if (!message) { showFormError('Please add a short message.', messageField); return; }

      if (errorEl) errorEl.hidden = true;
      const subject = subjectInput || ('Website enquiry from ' + name);
      const body = 'Hi Ujjwal,\n\n' + message + '\n\n— ' + name + '\n' + email;
      const link = 'mailto:' + EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);
      toast('Opening your email app…');
      window.location.href = link;
    });
  }

  /* ---------- Print / Save as PDF ---------- */
  const printBtn = $('#printResume');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  /* ---------- Command palette (Ctrl / Cmd + K) ---------- */
  const paletteOverlay = $('#paletteOverlay');
  const paletteInput = $('#paletteInput');
  const paletteList = $('#paletteList');
  const openPaletteBtn = $('#openPalette');
  let paletteCommands = [];
  let paletteFiltered = [];
  let paletteIndex = 0;
  let paletteLastFocus = null;
  let paletteOpen = false;

  function scrollToSection(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    if (window.history && window.history.replaceState) window.history.replaceState(null, '', selector);
  }

  function getCommands() {
    const dark = root.dataset.theme === 'dark';
    return [
      { icon: '01', label: 'About', hint: 'Section', keywords: 'bio profile who summary introduction', run: () => scrollToSection('#about') },
      { icon: '02', label: 'How I move cargo', hint: 'Section', keywords: 'approach workflow process cargo steps', run: () => scrollToSection('#approach') },
      { icon: '03', label: 'Experience', hint: 'Section', keywords: 'work history roles jobs career starlight', run: () => scrollToSection('#experience') },
      { icon: '04', label: 'Capabilities', hint: 'Section', keywords: 'skills tools excel python django data', run: () => scrollToSection('#capabilities') },
      { icon: '05', label: 'Credentials', hint: 'Section', keywords: 'education certifications training degree iata dgr', run: () => scrollToSection('#credentials') },
      { icon: '06', label: 'Contact', hint: 'Section', keywords: 'get in touch email message form', run: () => scrollToSection('#contact') },
      { icon: '✉', label: 'Copy email address', hint: EMAIL, keywords: 'mail clipboard contact', run: copyEmail },
      { icon: '↗', label: 'Open LinkedIn', hint: 'linkedin.com', keywords: 'social network profile connect', run: () => window.open(LINKEDIN, '_blank', 'noopener,noreferrer') },
      { icon: '◐', label: dark ? 'Switch to light theme' : 'Switch to dark theme', hint: 'Theme', keywords: 'theme dark light mode appearance', run: toggleTheme },
      { icon: '⎙', label: 'Print / save as PDF', hint: 'Resume', keywords: 'print pdf resume cv download paper', run: () => window.print() }
    ];
  }

  function paintPaletteSelection() {
    const items = $$('.palette-item', paletteList);
    items.forEach((item, i) => {
      const selected = i === paletteIndex;
      item.classList.toggle('is-selected', selected);
      item.setAttribute('aria-selected', String(selected));
    });
    const active = items[paletteIndex];
    if (paletteInput) {
      if (active) paletteInput.setAttribute('aria-activedescendant', active.id);
      else paletteInput.removeAttribute('aria-activedescendant');
    }
    if (active && typeof active.scrollIntoView === 'function') {
      active.scrollIntoView({ block: 'nearest' });
    }
  }

  function renderPalette(query) {
    if (!paletteList) return;
    const q = String(query || '').trim().toLowerCase();
    paletteFiltered = paletteCommands.filter(cmd =>
      (cmd.label + ' ' + cmd.hint + ' ' + cmd.keywords).toLowerCase().includes(q)
    );
    paletteIndex = 0;
    paletteList.textContent = '';

    if (!paletteFiltered.length) {
      const empty = document.createElement('li');
      empty.className = 'palette-empty';
      empty.textContent = 'No matches. Try “experience”, “email” or “theme”.';
      paletteList.appendChild(empty);
      if (paletteInput) paletteInput.removeAttribute('aria-activedescendant');
      return;
    }

    paletteFiltered.forEach((cmd, i) => {
      const li = document.createElement('li');
      li.setAttribute('role', 'presentation');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item';
      btn.id = 'palette-opt-' + i;
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', 'false');

      const icon = document.createElement('span');
      icon.className = 'palette-item-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = cmd.icon;
      const label = document.createElement('span');
      label.className = 'palette-item-label';
      label.textContent = cmd.label;
      const hint = document.createElement('span');
      hint.className = 'palette-item-hint';
      hint.textContent = cmd.hint;

      btn.append(icon, label, hint);
      btn.addEventListener('click', () => executePalette(i));
      btn.addEventListener('pointermove', () => {
        if (paletteIndex !== i) {
          paletteIndex = i;
          paintPaletteSelection();
        }
      });
      li.appendChild(btn);
      paletteList.appendChild(li);
    });
    paintPaletteSelection();
  }

  function movePaletteSelection(delta) {
    if (!paletteFiltered.length) return;
    paletteIndex = (paletteIndex + delta + paletteFiltered.length) % paletteFiltered.length;
    paintPaletteSelection();
  }

  function executePalette(index) {
    const cmd = paletteFiltered[index];
    if (!cmd) return;
    closePalette();
    window.setTimeout(() => { if (typeof cmd.run === 'function') cmd.run(); }, 30);
  }

  function openPalette() {
    if (!paletteOverlay || !paletteInput) return;
    if (mobileMenu && mobileMenu.classList.contains('is-open')) setMenu(false);
    paletteLastFocus = document.activeElement;
    paletteCommands = getCommands();
    paletteOpen = true;
    paletteOverlay.hidden = false;
    document.body.classList.add('palette-open');
    paletteInput.value = '';
    renderPalette('');
    window.requestAnimationFrame(() => paletteInput.focus());
  }

  function closePalette() {
    if (!paletteOverlay || !paletteOpen) return;
    paletteOpen = false;
    paletteOverlay.hidden = true;
    document.body.classList.remove('palette-open');
    if (paletteLastFocus && typeof paletteLastFocus.focus === 'function') paletteLastFocus.focus();
  }

  if (openPaletteBtn) openPaletteBtn.addEventListener('click', openPalette);
  if (paletteInput) {
    paletteInput.addEventListener('input', () => {
      paletteCommands = getCommands();
      renderPalette(paletteInput.value);
    });
    paletteInput.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); movePaletteSelection(1); }
      else if (event.key === 'ArrowUp') { event.preventDefault(); movePaletteSelection(-1); }
      else if (event.key === 'Enter') { event.preventDefault(); executePalette(paletteIndex); }
      else if (event.key === 'Escape') { event.preventDefault(); closePalette(); }
      else if (event.key === 'Tab') { event.preventDefault(); }
    });
  }
  if (paletteOverlay) {
    paletteOverlay.addEventListener('mousedown', (event) => {
      if (event.target === paletteOverlay) closePalette();
    });
  }
  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (paletteOpen) closePalette();
      else openPalette();
    } else if (event.key === 'Escape' && paletteOpen) {
      closePalette();
    }
  });
})();
