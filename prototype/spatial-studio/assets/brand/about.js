(() => {
  const homes = {basic:'prototype-one-page', green:'home-green', apple:'home-apple', cartoon:'home-cartoon', studio:'home-spatial-studio'};
  const query = new URLSearchParams(location.search);
  const source = query.get('from');
  const key = Object.hasOwn(homes, source) ? source : 'basic';
  document.body.dataset.theme = key;
  const home = /\/prototype\/(?:[^/]+\/)?about\.html$/.test(location.pathname) ? 'index' : homes[key];
  query.delete('from');
  const settings = new URLSearchParams();
  for (const id of ['palette','font','layout']) if (query.has(id)) settings.set(id,query.get(id));
  for (const link of document.querySelectorAll('[data-home]')) {
    link.href = home + '.html' + (settings.size ? '?' + settings : '') + link.hash;
  }
})();
