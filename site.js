/* Without this script every page still shows all of its content, and the slip shows one order. */
document.documentElement.classList.add('js');
(() => {
  const seen = new IntersectionObserver((list) => list.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('seen'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('main > section, main > div, footer').forEach((part, p) => {
    if (p === 0) return; // the first screen is there at once
    part.querySelectorAll('h2, h3, .lead, dl > div, li, img, .btn, table, details, .slip').forEach((el, n) => {
      el.classList.add('in-view'); el.style.setProperty('--n', Math.min(n, 5)); seen.observe(el);
    });
  });
})();
(() => {
  const slip = document.querySelector('.slip');
  if (!slip) return;
  const menu = { noodle: ['招牌牛肉麵', 180, '寬麵'], hotpot: ['番茄牛肉麵', 190, '細麵'], snack: ['滷味拼盤', 90, ''], tea: ['紅茶', 30, ''] };
  const MOST = 9;
  let order = { noodle: 1, snack: 1 }, way = 'table';
  const el = (tag, cls, ...kids) => { const e = document.createElement(tag); if (cls) e.className = cls; e.append(...kids); return e; };
  const row = (...cells) => el('div', 'r', ...cells.map((c) => (typeof c === 'string' ? el('span', '', c) : c)));
  const draw = () => {
    const now = new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Taipei', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).replace(',', '');
    const table = way === 'table', ids = Object.keys(menu).filter((id) => order[id]);
    const total = ids.reduce((sum, id) => sum + menu[id][1] * order[id], 0);
    const lines = [el('div', 'shop', '老張牛肉麵', document.createElement('br'), '中正店'), row(el('mark', '', table ? '桌位點餐 桌號 A1' : '外帶'), '0014')];
    if (!table) lines.push(el('div', 'huge', '盡快取餐'));
    lines.push(row(now, table ? '櫃檯付款' : 'LINE Pay'), el('hr'));
    ids.forEach((id) => {
      lines.push(row(menu[id][0], `x${order[id]}`, String(menu[id][1] * order[id])));
      if (menu[id][2]) lines.push(el('div', 'opt', menu[id][2]));
    });
    if (!ids.length) lines.push(el('div', '', '還沒有餐點'));
    lines.push(el('hr'), el('div', 'r sum', el('span', '', '合計'), el('span', '', `NT$${total}`)));
    if (!table && ids.length) lines.push(el('div', 'end', el('mark', '', '已 付 款')));
    slip.replaceChildren(...lines);
    slip.classList.remove('feed'); void slip.offsetWidth; slip.classList.add('feed');
  };
  document.querySelectorAll('[data-dish]').forEach((b) => b.addEventListener('click', () => { const id = b.dataset.dish; order[id] = Math.min((order[id] || 0) + 1, MOST); draw(); }));
  document.querySelectorAll('[data-way]').forEach((b) => b.addEventListener('click', () => {
    way = b.dataset.way; document.querySelectorAll('[data-way]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); draw();
  }));
  document.querySelector('.clear').addEventListener('click', () => { order = {}; draw(); });
  
})();
