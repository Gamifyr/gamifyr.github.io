(() => {
  document.documentElement.classList.add('js');
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('open');
  }
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('open', open);
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.nav')) closeMenu(); });
  document.querySelector('#year').textContent = new Date().getFullYear();

  window.matchMedia('(min-width: 761px)').addEventListener('change', closeMenu);

  const games = Array.isArray(window.GAMIFYR_GAMES) ? window.GAMIFYR_GAMES : [];
  const grid = document.querySelector('#games-grid');
  if (!grid) return;
  const filters = document.querySelector('.filters');
  const search = document.querySelector('#game-search');
  let selected = 'All games';
  const categories = ['All games', ...new Set(games.map(game => game.category))];
  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }
  function safeUrl(value) {
    try { const url = new URL(value, location.href); return ['http:', 'https:'].includes(url.protocol) ? url.href : '#'; } catch { return '#'; }
  }
  categories.forEach(category => {
    const button = element('button', 'filter', category);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(category === selected));
    button.addEventListener('click', () => {
      selected = category;
      filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      render();
    });
    filters.append(button);
  });
  function render() {
    const term = search.value.trim().toLowerCase();
    const visible = games.filter(game => (selected === 'All games' || game.category === selected) && `${game.title} ${game.category} ${game.description}`.toLowerCase().includes(term));
    grid.replaceChildren();
    visible.forEach(game => {
      const card = element('article', 'game-card');
      const cover = element('a', `game-cover ${['purple', 'lime', 'coral'].includes(game.accent) ? game.accent : 'purple'}`);
      cover.href = safeUrl(game.url);
      cover.setAttribute('aria-label', `See ${game.title} on Google Play`);
      const fallback = element('span', 'cover-fallback', game.title);
      cover.append(fallback);
      if (game.image) {
        const img = element('img');
        img.alt = game.imageAlt || `${game.title} game artwork`;
        img.loading = 'lazy'; img.width = 1052; img.height = 592;
        img.addEventListener('error', () => img.remove(), { once: true });
        img.src = safeUrl(game.image);
        cover.append(img);
      }
      cover.append(element('span', 'game-platform', 'ANDROID'));
      const copy = element('div', 'game-copy');
      copy.append(element('p', 'eyebrow', game.category));
      const title = element('h3');
      const link = element('a', '', game.title); link.href = safeUrl(game.url);
      title.append(link, element('span', '', '↗'));
      copy.append(title, element('p', 'game-description', game.description));
      const cta = element('a', 'text-link', 'Get it on Google Play ↗'); cta.href = safeUrl(game.url);
      copy.append(cta); card.append(cover, copy); grid.append(card);
    });
    if (!term && selected === 'All games') {
      const upcoming = element('article', 'upcoming');
      upcoming.append(element('span', 'eyebrow', 'THE NEXT CHAPTER'));
      const symbol = element('div', 'upcoming-symbol', '✳'); symbol.setAttribute('aria-hidden', 'true');
      upcoming.append(symbol, element('h3', '', 'More play on the way.'), element('p', '', 'New ideas. New challenges. Keep an eye on our Google Play page for future releases.'));
      const link = element('a', 'text-link', 'Visit the studio on Google Play ↗');
      link.href = 'https://play.google.com/store/apps/dev?id=7361969536363794486';
      upcoming.append(link); grid.append(upcoming);
    }
    document.querySelector('#empty-state').hidden = visible.length > 0;
    document.querySelector('#results-status').textContent = `${visible.length} ${visible.length === 1 ? 'game' : 'games'} found`;
  }
  search.addEventListener('input', render);
  render();
})();
