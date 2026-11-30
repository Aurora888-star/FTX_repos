/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

const Fangtx_icons = {
  bookstore: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
  shortplay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
  bookshelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="6" width="5" height="14" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>',
  scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/></svg>'
};

const Fangtx_navConfig = [
  { key: 'bookstore', label: '书城', href: 'bookstore.html' },
  { key: 'shortplay', label: '短剧', href: 'shortplay.html' },
  { key: 'bookshelf', label: '书架', href: 'bookshelf.html' },
  { key: 'profile', label: '我的', href: 'profile.html' }
];

function Fangtx_renderNav(Fangtx_activeKey) {
  const Fangtx_nav = document.getElementById('Fangtx_nav');
  if (!Fangtx_nav) return;
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_navConfig) {
    const Fangtx_activeClass = Fangtx_item.key === Fangtx_activeKey ? ' Fangtx_active' : '';
    Fangtx_html += '<a class="Fangtx_navItem' + Fangtx_activeClass + '" href="' + Fangtx_item.href + '">'
      + Fangtx_icons[Fangtx_item.key] + '<span>' + Fangtx_item.label + '</span></a>';
  }
  Fangtx_nav.innerHTML = Fangtx_html;
}

async function Fangtx_fetchData(Fangtx_url) {
  try {
    const Fangtx_response = await fetch(Fangtx_url);
    const Fangtx_result = await Fangtx_response.json();
    if (Fangtx_result.code === 0) {
      console.log('[Fangtx] 接口返回成功：' + Fangtx_url, Fangtx_result);
      return Fangtx_result.data;
    }
    console.error('[Fangtx] 接口返回业务错误：' + Fangtx_url, Fangtx_result);
    return null;
  } catch (Fangtx_error) {
    console.error('[Fangtx] 接口请求失败：' + Fangtx_url, Fangtx_error);
    return null;
  }
}

function Fangtx_formatCount(Fangtx_value) {
  const Fangtx_number = Number(Fangtx_value) || 0;
  if (Fangtx_number >= 100000000) {
    return (Fangtx_number / 100000000).toFixed(1).replace(/\.0$/, '') + '亿';
  }
  if (Fangtx_number >= 10000) {
    return (Fangtx_number / 10000).toFixed(1).replace(/\.0$/, '') + '万';
  }
  return String(Fangtx_number);
}

function Fangtx_escapeHtml(Fangtx_text) {
  const Fangtx_div = document.createElement('div');
  Fangtx_div.textContent = Fangtx_text == null ? '' : String(Fangtx_text);
  return Fangtx_div.innerHTML;
}

function Fangtx_setupTabs(Fangtx_containerId, Fangtx_callback) {
  const Fangtx_container = document.getElementById(Fangtx_containerId);
  if (!Fangtx_container) return;
  Fangtx_container.addEventListener('click', function (Fangtx_event) {
    const Fangtx_tab = Fangtx_event.target.closest('.Fangtx_topTab, .Fangtx_filterChip');
    if (!Fangtx_tab) return;
    const Fangtx_all = Fangtx_container.querySelectorAll('.Fangtx_topTab, .Fangtx_filterChip');
    for (const Fangtx_node of Fangtx_all) Fangtx_node.classList.remove('Fangtx_active');
    Fangtx_tab.classList.add('Fangtx_active');
    Fangtx_callback(Fangtx_tab.dataset.value || Fangtx_tab.textContent.trim());
  });
}
