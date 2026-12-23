/* Comparison controls do not own or reset either of the existing moving models. */
(() => {
  'use strict';
  function init() {
    const root = document.documentElement;
    const query = new URL(location.href).searchParams;
    const key = 'moveit-serious-appearance-v3';
    const layout = root.dataset.seriousLayout;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
    const palettes = ['blue', 'burgundy', 'neatly'];
    const fonts = Array.from(document.querySelector('#serious-font').options, option => option.value);
    const state = { palette: query.get('palette') || saved[layout]?.palette || root.dataset.homePalette || 'blue', font: query.get('font') || saved.font || 'manrope' };
    if (!palettes.includes(state.palette)) state.palette = 'blue';
    if (!fonts.includes(state.font)) state.font = 'manrope';
    const frame = document.querySelector('#apartment-journey-frame');
    let fitVersion = 0;
    function fitHeadings() {
      const version = ++fitVersion;
      const family = { manrope: 'Manrope', tovar: 'MoveTovar', onder: 'MoveOnder', sangyo: 'MoveSangyo', ekran: 'MoveEkran', murs: 'MoveMurs' }[state.font];
      document.fonts.load('500 48px "' + family + '"').then(() => {
        if (version !== fitVersion) return;
        const context = document.createElement('canvas').getContext('2d');
        for (const heading of document.querySelectorAll('h1 .big,h1 .small,.continuation h2,.editorial-benefits .benefit-title,.eb-panel h3,.ep-title,.green-conditions h3,.green-bento-copy strong,.green-process h3')) {
          heading.style.removeProperty('font-size');
          const available = Math.min(heading.clientWidth, heading.parentElement.clientWidth);
          if (!available) continue;
          const style = getComputedStyle(heading);
          context.font = style.fontWeight + ' ' + style.fontSize + ' ' + style.fontFamily;
          const words = heading.innerText.trim().split(/\s+/).flatMap(word => {const parts=word.split('\u00ad');return parts.map((part,index)=>part+(index<parts.length-1?'‐':''));});
          const longest = Math.max(...words.map(word => context.measureText(word).width));
          if (longest > available) heading.style.fontSize = Math.floor(parseFloat(style.fontSize) * available / longest * .98) + 'px';
        }
        if (window.moveitSeriousPreview) window.moveitSeriousPreview.fontReady = state.font;
      });
    }
    function sync() {
      root.dataset.homePalette = state.palette;
      root.dataset.seriousFont = state.font;
      document.querySelector('#serious-palette').value = state.palette;
      document.querySelector('#serious-font').value = state.font;
      document.querySelectorAll('.layout-links a').forEach(link => {
        const url = new URL(link.href);
        const target = link.href.includes('home-serious-panorama.html') ? 'panorama' : 'editorial';
        url.searchParams.set('palette', target === layout ? state.palette : (saved[target]?.palette || (target === 'panorama' ? 'neatly' : 'burgundy')));
        url.searchParams.set('font', state.font);
        link.href = url.href;
      });
      saved = { ...saved, [layout]: { palette: state.palette }, font: state.font };
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
      if (frame?.contentWindow) frame.contentWindow.postMessage({ type: 'moveit-home-palette', palette: state.palette }, location.protocol === 'file:' ? '*' : location.origin);
      fitHeadings();
    }
    for (const name of ['palette', 'font']) document.querySelector('#serious-' + name).addEventListener('change', event => {
      state[name] = event.target.value;
      sync();
      const url = new URL(location.href);
      url.searchParams.set(name, state[name]);
      history.replaceState(history.state, '', url);
    });
    frame?.addEventListener('load', sync);
    window.addEventListener('resize', fitHeadings, { passive: true });
    sync();
    // A compact mobile summary reuses the existing wizard's Edit controls and state.
    const wizard = document.querySelector('.journey-wizard');
    // The shared wizard also serves the older directions. Clean only this preview's rendered labels.
    function plainWizardLabels() {
      if (!wizard) return;
      const walker = document.createTreeWalker(wizard, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (/[↗→←]/.test(node.nodeValue)) node.nodeValue = node.nodeValue.replace(/[↗→←]/g, '').trim();
      }
    }
    if (wizard) {
      plainWizardLabels();
      new MutationObserver(plainWizardLabels).observe(wizard, { childList: true, subtree: true, characterData: true });
    }
    const desktopSummary = wizard?.querySelector('.wizard-summary');
    if (desktopSummary) {
      const mobileSummary = document.createElement('details');
      mobileSummary.className = 'mobile-plan-summary';
      mobileSummary.innerHTML = '<summary><strong>Ваш выбор</strong><span></span></summary><div class="wizard-review"></div>';
      wizard.querySelector('.wizard-progress').after(mobileSummary);
      function syncSummary() {
        mobileSummary.querySelector('.wizard-review').innerHTML = desktopSummary.innerHTML;
        mobileSummary.querySelector('summary>span').textContent = desktopSummary.querySelector('dd')?.textContent || 'Уточним с менеджером';
      }
      new MutationObserver(syncSummary).observe(desktopSummary, { childList: true, subtree: true, characterData: true });
      syncSummary();
    }
    // The legacy case gets its supplied photograph; stock images never become proof of work.
    const project = document.querySelector('#proof-content .project-media');
    if (project) {
      const image = new Image();
      image.src = 'assets/mvideo-project.jpg';
      image.alt = 'Фото офиса М.Видео из предоставленных материалов корпоративного проекта';
      image.width = 1176; image.height = 882; image.loading = 'lazy';
      project.replaceChildren(image);
    }
    const preparation = document.querySelector('#preparation');
    function articlePhotos() {
      const covers={
        'office':['assets/home-restored/photos/7217856.jpg','Перенос коробок для офиса'],
        'documents':['assets/guide-photos/8872342.jpg','Сотрудник проверяет документы в архиве'],
        'tech':['assets/guide-photos/9300739.jpg','Монитор и ноутбук на рабочем столе'],
        'furniture':['assets/home-restored/photos/7464662.jpg','Перенос дивана'],
        'boxes':['assets/guide-photos/4246112.jpg','На коробке делают пометку о хрупких вещах'],
        'access':['assets/guide-photos/7031907.jpg','Лифт и лестница в холле здания'],
        'start':['assets/guide-photos/8062307.jpg','Составление списка перед переездом'],
        'fragile':['assets/guide-photos/7217885.jpg','Посуда и упаковочная бумага'],
        'self-pack':['assets/guide-photos/4247760.jpg','Подготовка коробки дома'],
        'arrival':['assets/guide-photos/7415024.jpg','Семья с коробками в новой квартире'],
        'materials':['assets/guide-photos/7309889.jpg','Рулоны воздушно-пузырчатой плёнки'],
        'glass':['assets/guide-photos/34302960.jpg','Большое круглое зеркало в комнате'],
        'art':['assets/guide-photos/10322820.jpg','Рамы для картин перед упаковкой']
      };
      if(root.id==='green'||layout==='apple'){
        preparation?.querySelectorAll('.editorial-cover img').forEach(image=>{
          const id=image.closest('a')?.hash.split('/')[1];
          const cover=covers[id];
          if(!cover||image.getAttribute('src')===cover[0])return;
          image.dataset.seriousPhoto='true';
          image.alt=cover[1];
          image.loading='lazy';
          image.src=cover[0];
        });
        return;
      }
      const images = ['assets/serious/photos/8477429.jpg', 'assets/serious/photos/3791242.jpg', 'assets/serious/photos/7843980.jpg'];
      preparation?.querySelectorAll('.editorial-cover img:not([data-serious-photo])').forEach((image, i) => {
        image.dataset.seriousPhoto = 'true'; image.src = images[i % images.length];
        image.alt = 'Стоковая иллюстрация подготовки вещей к переезду';
        image.loading = 'lazy'; image.width = 800; image.height = 600;
      });
    }
    articlePhotos();
    if (preparation) new MutationObserver(articlePhotos).observe(preparation, { childList: true, subtree: true });
    // Preserve the latest short-request choice: description and contact, no address step.
    const form = document.querySelector('#short-request-form');
    const description = document.querySelector('#short-description');
    const contact = document.querySelector('#short-contact');
    const error = document.querySelector('#short-contact-error');
    const result = document.querySelector('#short-request-result');
    const draftKey = 'moveit-serious-short-request-v1';
    let draft = {};
    try { draft = JSON.parse(sessionStorage.getItem(draftKey)) || {}; } catch {}
    description.value = draft.description || '';
    contact.value = draft.contact || '';
    function save() {
      try { sessionStorage.setItem(draftKey, JSON.stringify({ description: description.value, contact: contact.value })); } catch {}
    }
    form.addEventListener('input', () => { save(); error.hidden = true; contact.removeAttribute('aria-invalid'); });
    form.addEventListener('submit', event => {
      event.preventDefault();
      save();
      const value = contact.value.trim();
      const digits = value.replace(/\D/g, '');
      const validPhone = /^[+\d\s().-]+$/.test(value) && digits.length >= 10 && digits.length <= 15;
      const validMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!validPhone && !validMail) {
        error.hidden = false; contact.setAttribute('aria-invalid', 'true'); contact.focus(); return;
      }
      document.querySelector('#short-result-description').textContent = description.value.trim() || 'Состав вещей и нужную помощь уточним с менеджером.';
      document.querySelector('#short-result-contact').textContent = 'Контакт для связи: ' + value;
      form.hidden = true; result.hidden = false; result.focus();
    });
    document.querySelector('#short-request-edit').addEventListener('click', () => { result.hidden = true; form.hidden = false; description.focus(); });
    document.querySelectorAll('a[href="#short-request"]').forEach(link => link.addEventListener('click', () => {
      if (form.hidden) { result.hidden = true; form.hidden = false; }
      setTimeout(() => contact.focus({ preventScroll: true }), 250);
    }));
    window.moveitSeriousPreview = { ready: true, layout: root.dataset.seriousLayout, fitHeadings };
    window.addEventListener('moveit:scenechange', fitHeadings);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
