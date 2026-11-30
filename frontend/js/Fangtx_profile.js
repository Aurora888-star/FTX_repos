/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

const Fangtx_funcIcons = {
  order: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20 15a3 3 0 0 1-3 3H9l-5 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z"/></svg>',
  create: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 4.5-1 11-11-3.5-3.5-11 11z"/><path d="m14.5 6.5 3.5 3.5"/></svg>',
  reserve: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/></svg>',
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M7 8h10a4 4 0 0 1 4 4l-1 5a2 2 0 0 1-3.5 1L14 15h-4l-2.5 3A2 2 0 0 1 4 17l-1-5a4 4 0 0 1 4-4z"/><path d="M7.5 11v3M6 12.5h3"/></svg>',
  vip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m3 9 4 4 5-8 5 8 4-4-2 10H5z"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.9.7-1.5 1.2-1.5 2.5M12 17h.01"/></svg>'
};

const Fangtx_fallbackDramas = [
  { Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话', Fangtx_title: '我说不出口的，都是假话' },
  { Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本', Fangtx_title: '规则怪谈：这七本神作不服来辩' }
];

function Fangtx_renderFuncGrid() {
  const Fangtx_grid = document.getElementById('Fangtx_funcGrid');
  if (!Fangtx_grid) return;
  const Fangtx_funcs = [
    { key: 'order', label: '我的订单' },
    { key: 'history', label: '浏览历史' },
    { key: 'message', label: '我的消息' },
    { key: 'create', label: '创作中心', badge: '有奖' },
    { key: 'reserve', label: '我的预约' },
    { key: 'game', label: '游戏中心' },
    { key: 'vip', label: '会员中心' },
    { key: 'help', label: '反馈与帮助' }
  ];
  let Fangtx_html = '';
  for (const Fangtx_func of Fangtx_funcs) {
    const Fangtx_badge = Fangtx_func.badge ? '<span class="Fangtx_funcDot">' + Fangtx_func.badge + '</span>' : '';
    Fangtx_html += '<div class="Fangtx_funcItem" data-key="' + Fangtx_func.key + '">'
      + '<span class="Fangtx_funcIcon">' + Fangtx_funcIcons[Fangtx_func.key] + Fangtx_badge + '</span>'
      + '<span>' + Fangtx_func.label + '</span></div>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
  Fangtx_grid.addEventListener('click', function (Fangtx_event) {
    const Fangtx_item = Fangtx_event.target.closest('.Fangtx_funcItem');
    if (Fangtx_item) console.log('[Fangtx_profile] 点击功能：' + Fangtx_item.dataset.key);
  });
}

function Fangtx_renderRecommendations(Fangtx_dramas) {
  const Fangtx_grid = document.getElementById('Fangtx_recoGrid');
  if (!Fangtx_grid) return;
  let Fangtx_html = '';
  for (const Fangtx_drama of Fangtx_dramas.slice(0, 2)) {
    Fangtx_html += '<article class="Fangtx_recoCard">'
      + '<div class="Fangtx_cover" style="--Fangtx_coverColor:' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_color) + '">'
      + '<span class="Fangtx_recoBadge">爆款</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_recoTitle">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</div></article>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
}

async function Fangtx_loadProfile() {
  const Fangtx_data = await Fangtx_fetchData('/api/user/profile/1');
  const Fangtx_user = Fangtx_data && Fangtx_data.user ? Fangtx_data.user : null;
  if (!Fangtx_user) return;

  const Fangtx_nickname = document.getElementById('Fangtx_nickname');
  if (Fangtx_nickname) Fangtx_nickname.textContent = Fangtx_user.Fangtx_nickname;
  const Fangtx_avatar = document.getElementById('Fangtx_avatar');
  if (Fangtx_avatar) Fangtx_avatar.style.background = 'linear-gradient(145deg,' + Fangtx_user.Fangtx_avatar_color + ',#2c4b6e)';

  const Fangtx_stats = document.getElementById('Fangtx_stats');
  if (Fangtx_stats) {
    Fangtx_stats.innerHTML = '<span><b>' + Fangtx_user.Fangtx_following + '</b>关注</span>'
      + '<span><b>' + Fangtx_user.Fangtx_fans + '</b>粉丝</span>'
      + '<span><b>' + Fangtx_user.Fangtx_likes + '</b>获赞</span>'
      + '<span><b>' + Fangtx_user.Fangtx_rescue + '</b>拯救书荒</span>';
  }
  const Fangtx_gold = document.getElementById('Fangtx_gold');
  if (Fangtx_gold) Fangtx_gold.textContent = Fangtx_user.Fangtx_gold;
  const Fangtx_balance = document.getElementById('Fangtx_balance');
  if (Fangtx_balance) Fangtx_balance.textContent = Number(Fangtx_user.Fangtx_balance).toFixed(2);
}

async function Fangtx_initProfile() {
  Fangtx_renderNav('profile');
  Fangtx_renderFuncGrid();
  await Fangtx_loadProfile();

  const Fangtx_data = await Fangtx_fetchData('/api/shortplays');
  Fangtx_renderRecommendations(Fangtx_data && Fangtx_data.shortplays ? Fangtx_data.shortplays : Fangtx_fallbackDramas);

  const Fangtx_scanBtn = document.getElementById('Fangtx_scanBtn');
  const Fangtx_menuBtn = document.getElementById('Fangtx_menuBtn');
  if (Fangtx_scanBtn) {
    Fangtx_scanBtn.innerHTML = Fangtx_icons.scan;
    Fangtx_scanBtn.addEventListener('click', function () { console.log('[Fangtx_profile] 打开扫一扫'); });
  }
  if (Fangtx_menuBtn) Fangtx_menuBtn.addEventListener('click', function () { console.log('[Fangtx_profile] 打开菜单'); });

  const Fangtx_welfareBtn = document.getElementById('Fangtx_welfareBtn');
  if (Fangtx_welfareBtn) {
    Fangtx_welfareBtn.addEventListener('click', function () {
      console.log('[Fangtx_profile] 领取今日专属福利');
      Fangtx_welfareBtn.textContent = '已领取';
    });
  }
}

Fangtx_initProfile();
