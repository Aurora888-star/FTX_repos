/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

const Fangtx_funcIcons = {
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M20 15a3 3 0 0 1-3 3H9l-5 3V6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3z"/></svg>',
  create: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m4 20 4.5-1 11-11-3.5-3.5-11 11z"/><path d="m14.5 6.5 3.5 3.5"/></svg>',
  like: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  game: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M7 8h10a4 4 0 0 1 4 4l-1 5a2 2 0 0 1-3.5 1L14 15h-4l-2.5 3A2 2 0 0 1 4 17l-1-5a4 4 0 0 1 4-4z"/><path d="M7.5 11v3M6 12.5h3"/></svg>',
  vip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="m3 9 4 4 5-8 5 8 4-4-2 10H5z"/></svg>',
  help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 4 2c-.9.7-1.5 1.2-1.5 2.5M12 17h.01"/></svg>'
};

/* 推荐位兜底直接用与真实 MySQL 对齐的短剧目录，不再用写死的渐变占位数据 */

function Fangtx_renderFuncGrid() {
  const Fangtx_grid = document.getElementById('Fangtx_funcGrid');
  if (!Fangtx_grid) return;
  const Fangtx_funcs = [
    { key: 'download', label: '我的下载' },
    { key: 'history', label: '浏览历史' },
    { key: 'message', label: '我的消息' },
    { key: 'create', label: '创作中心', badge: '有奖' },
    { key: 'like', label: '我的点赞' },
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
    if (!Fangtx_item) return;
    console.log('[Fangtx_profile] 点击功能：' + Fangtx_item.dataset.key);
    if (Fangtx_item.dataset.key === 'download') Fangtx_showToast('暂无下载内容');
    if (Fangtx_item.dataset.key === 'like') Fangtx_showToast('暂无点赞内容');
  });
}

function Fangtx_renderRecommendations(Fangtx_dramas) {
  const Fangtx_list = Fangtx_dramas || [];
  /* 最近阅读卡片同样取真实漫剧 id/剧名/封面，不再用写死的渐变占位 */
  const Fangtx_recent = Fangtx_list.find(function (item) { return Number(item.Fangtx_id) === 1; }) || Fangtx_list[0];
  if (Fangtx_recent) {
    const Fangtx_recentThumb = document.getElementById('Fangtx_recentThumb');
    const Fangtx_recentImage = Fangtx_shortCoverImage(Fangtx_recent.Fangtx_cover_image);
    if (Fangtx_recentThumb) {
      Fangtx_recentThumb.className = 'Fangtx_cover Fangtx_recentThumb' + Fangtx_shortCoverClass(Fangtx_recentImage);
      Fangtx_recentThumb.setAttribute('style', Fangtx_shortCoverStyle(Fangtx_recent.Fangtx_cover_color, Fangtx_recentImage));
    }
    const Fangtx_recentText = document.getElementById('Fangtx_recentCoverText');
    if (Fangtx_recentText) Fangtx_recentText.textContent = Fangtx_recent.Fangtx_cover_text || Fangtx_recent.Fangtx_title;
    const Fangtx_recentTitle = document.getElementById('Fangtx_recentTitle');
    if (Fangtx_recentTitle) Fangtx_recentTitle.textContent = Fangtx_recent.Fangtx_title;
    const Fangtx_recentBtn = document.getElementById('Fangtx_recentBtn');
    if (Fangtx_recentBtn) Fangtx_recentBtn.href = 'shortdetail.html?id=' + Number(Fangtx_recent.Fangtx_id);
  }

  const Fangtx_grid = document.getElementById('Fangtx_recoGrid');
  if (!Fangtx_grid) return;
  /* 热门漫剧按热度取前两部，封面/剧名/id 均来自接口（服务在即为真实 MySQL） */
  const Fangtx_hot = Fangtx_list.slice().sort(function (a, b) {
    return (Number(b.Fangtx_heat) || 0) - (Number(a.Fangtx_heat) || 0) || (Number(a.Fangtx_id) || 0) - (Number(b.Fangtx_id) || 0);
  }).slice(0, 2);
  let Fangtx_html = '';
  for (const Fangtx_drama of Fangtx_hot) {
    const Fangtx_image = Fangtx_shortCoverImage(Fangtx_drama.Fangtx_cover_image);
    Fangtx_html += '<a class="Fangtx_recoCard" href="shortdetail.html?id=' + Number(Fangtx_drama.Fangtx_id) + '" title="' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '">'
      + '<div class="Fangtx_cover' + Fangtx_shortCoverClass(Fangtx_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_drama.Fangtx_cover_color, Fangtx_image) + '">'
      + '<span class="Fangtx_recoBadge">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_tag || '漫剧') + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text || Fangtx_drama.Fangtx_title) + '</span></div>'
      + '<div class="Fangtx_recoTitle">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
}

/** 未登录显示“未登录”；登录后昵称、统计全部来自真实用户接口 */
function Fangtx_renderProfileUser(Fangtx_user) {
  Fangtx_applyAvatar('Fangtx_avatarImg', Fangtx_user);
  const Fangtx_nickname = document.getElementById('Fangtx_nickname');
  if (Fangtx_nickname) Fangtx_nickname.textContent = Fangtx_user ? Fangtx_user.Fangtx_nickname : '未登录';

  const Fangtx_stats = document.getElementById('Fangtx_stats');
  if (Fangtx_stats) {
    if (Fangtx_user) {
      Fangtx_stats.innerHTML = '<span><b>' + (Fangtx_user.Fangtx_following || 0) + '</b>关注</span>'
        + '<span><b>' + (Fangtx_user.Fangtx_fans || 0) + '</b>粉丝</span>'
        + '<span><b>' + (Fangtx_user.Fangtx_likes || 0) + '</b>获赞</span>'
        + '<span><b>' + (Fangtx_user.Fangtx_rescue || 0) + '</b>拯救书荒</span>';
    } else {
      Fangtx_stats.innerHTML = '<span><b>--</b>关注</span><span><b>--</b>粉丝</span><span><b>--</b>获赞</span><span><b>--</b>拯救书荒</span>';
    }
  }
}

async function Fangtx_loadProfile() {
  if (!Fangtx_isLogin()) {
    Fangtx_renderProfileUser(null);
    return;
  }
  const Fangtx_data = await Fangtx_fetchData('/api/user/me');
  let Fangtx_user = Fangtx_data && Fangtx_data.user ? Fangtx_data.user : Fangtx_getUser();
  if (!Fangtx_user || !Fangtx_user.Fangtx_nickname) Fangtx_user = null;
  if (Fangtx_user) {
    try { localStorage.setItem('Fangtx_user', JSON.stringify(Fangtx_user)); } catch (Fangtx_error) { console.warn(Fangtx_error); }
  }
  Fangtx_renderProfileUser(Fangtx_user);
}

async function Fangtx_initProfile() {
  Fangtx_renderNav('profile');
  Fangtx_renderFuncGrid();
  await Fangtx_loadProfile();

  const Fangtx_head = document.getElementById('Fangtx_profileHead');
  if (Fangtx_head) {
    Fangtx_head.addEventListener('click', function () { location.href = 'profile-detail.html'; });
    Fangtx_head.addEventListener('keydown', function (Fangtx_event) {
      if (Fangtx_event.key === 'Enter' || Fangtx_event.key === ' ') {
        Fangtx_event.preventDefault();
        location.href = 'profile-detail.html';
      }
    });
  }

  const Fangtx_data = await Fangtx_fetchData('/api/shortplays');
  const Fangtx_dramas = Fangtx_data && Fangtx_data.shortplays && Fangtx_data.shortplays.length
    ? Fangtx_data.shortplays : Fangtx_catalogShortplays();
  Fangtx_renderRecommendations(Fangtx_dramas);

  const Fangtx_scanBtn = document.getElementById('Fangtx_scanBtn');
  const Fangtx_menuBtn = document.getElementById('Fangtx_menuBtn');
  if (Fangtx_scanBtn) {
    Fangtx_scanBtn.innerHTML = Fangtx_icons.scan;
    Fangtx_scanBtn.addEventListener('click', function () { console.log('[Fangtx_profile] 打开扫一扫'); });
  }
  if (Fangtx_menuBtn) Fangtx_menuBtn.addEventListener('click', function () { console.log('[Fangtx_profile] 打开菜单'); });

}

Fangtx_initProfile();
