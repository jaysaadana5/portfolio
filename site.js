(() => {
  const toc = document.querySelector('.toc-disclosure');
  if (toc) {
    const wideScreen = matchMedia('(min-width: 901px)');
    toc.open = wideScreen.matches;
    wideScreen.addEventListener('change', event => { toc.open = event.matches; });
  }
  const menu = document.querySelector('.menu-toggle');
  const links = document.querySelector('.site-links');
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    links.classList.toggle('is-open', open);
  });
  links?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    links.classList.remove('is-open');
    menu?.setAttribute('aria-expanded', 'false');
    if (menu) menu.textContent = 'Menu';
  }));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      menu.click();
      menu.focus();
    }
  });
  document.querySelectorAll('.job-button').forEach(button => button.addEventListener('click', () => {
    const job = button.closest('.job');
    const open = !job.classList.contains('open');
    job.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
  }));
  document.querySelectorAll('.category').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.category').forEach(item => {
      item.classList.toggle('active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    document.querySelectorAll('.work-card').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && !card.dataset.type.split(' ').includes(button.dataset.filter);
    });
  }));
  document.querySelectorAll('.article-body pre').forEach(pre => {
    const label = document.createElement('span');
    label.className = 'code-label';
    label.textContent = 'SQL';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'code-copy';
    button.textContent = 'Copy';
    button.setAttribute('aria-label', 'Copy SQL code');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.querySelector('code').textContent);
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = 'Copy'; }, 2000);
      } catch { button.textContent = 'Select to copy'; }
    });
    pre.append(label, button);
  });
})();
