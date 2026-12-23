(() => {
  function companyURL(anchor) {
    const settings = new URLSearchParams(location.search);
    const url = new URL('about.html',location.href);
    url.searchParams.set('from',document.body.dataset.brand);
    for (const key of ['palette','font','layout']) {
      if (settings.has(key)) url.searchParams.set(key,settings.get(key));
    }
    return 'about.html' + url.search + anchor;
  }
  function updateCompanyLink(event) {
    const link = event.target.closest('a[href^="about.html"]');
    if (link) link.setAttribute('href',companyURL(link.hash));
  }
  // The theme picker changes the URL in place, and search creates links on demand.
  for (const event of ['click','auxclick','contextmenu']) {
    document.addEventListener(event,updateCompanyLink,true);
  }
  const strip = document.querySelector('.client-records');
  if (strip) {
    strip.tabIndex = 0;
    strip.setAttribute('aria-labelledby','clients-title');
  }
  const button = document.querySelector('.move-toggle');
  if (button) {
    const links = document.getElementById('move-links');
    function toggle(open) {
      button.setAttribute('aria-expanded', String(open));
      links.classList.toggle('open', open);
      if (open) links.querySelector('a').focus({preventScroll:true});
    }
    button.onclick = () => toggle(!links.classList.contains('open'));
    document.addEventListener('click', e => {
      if (!button.contains(e.target)) toggle(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        toggle(false);
        button.focus();
      }
    });
    document.addEventListener('focusin', e => {
      if (!links.contains(e.target) && !button.contains(e.target)) toggle(false);
    });
  }
  // Old bookmarks and links from the preparation search still use these fragments.
  function route() {
    const id = location.hash;
    if (id === '#service-conditions' || id === '#proof-content') {
      const anchor = id === '#proof-content' ? '#projects' : id;
      location.replace(companyURL(anchor));
    }
    document.body.classList.toggle('move-answer', id.startsWith('#answer/') &&
      !!document.getElementById('faq-' + id.slice(8)));
  }
  addEventListener('hashchange',route);
  addEventListener('DOMContentLoaded',route);
})();
