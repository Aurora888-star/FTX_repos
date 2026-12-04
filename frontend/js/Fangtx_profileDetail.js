/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/** 资料页所有真实字段均来自 /api/user/me（token 鉴权），未登录不读取任何用户数据 */
function Fangtx_fillProfileDetail(Fangtx_user) {
  const Fangtx_login = !!Fangtx_user;
  const Fangtx_set = function (Fangtx_id, Fangtx_value) {
    const Fangtx_node = document.getElementById(Fangtx_id);
    if (Fangtx_node) Fangtx_node.textContent = Fangtx_value;
  };

  Fangtx_set('Fangtx_detailNickname', Fangtx_login ? Fangtx_user.Fangtx_nickname : '未登录');
  Fangtx_set('Fangtx_infoNickname', Fangtx_login ? Fangtx_user.Fangtx_nickname : '未登录');
  Fangtx_set('Fangtx_infoUsername', Fangtx_login ? Fangtx_user.Fangtx_username : '登录后可见');
  Fangtx_set('Fangtx_infoPhone', Fangtx_login ? (Fangtx_user.Fangtx_phone || '未填写') : '登录后可见');
  Fangtx_set('Fangtx_infoEmail', Fangtx_login ? (Fangtx_user.Fangtx_email || '未填写') : '登录后可见');
  Fangtx_set('Fangtx_infoUid', Fangtx_login ? Fangtx_user.Fangtx_id : '登录后可见');
  Fangtx_set('Fangtx_infoLogin', Fangtx_login ? '已登录' : '未登录');
  Fangtx_set('Fangtx_infoTime', Fangtx_login ? (Fangtx_user.Fangtx_create_time || '—') : '登录后可见');

  const Fangtx_hint = document.getElementById('Fangtx_loginHint');
  if (Fangtx_hint) Fangtx_hint.style.display = Fangtx_login ? 'none' : 'block';
}

async function Fangtx_initProfileDetail() {
  Fangtx_renderNav('profile');
  const Fangtx_backBtn = document.getElementById('Fangtx_backBtn');
  if (Fangtx_backBtn) Fangtx_backBtn.addEventListener('click', function () { history.back(); });

  let Fangtx_user = null;
  if (Fangtx_isLogin()) {
    const Fangtx_data = await Fangtx_fetchData('/api/user/me');
    Fangtx_user = Fangtx_data && Fangtx_data.user ? Fangtx_data.user : Fangtx_getUser();
    if (!Fangtx_user || !Fangtx_user.Fangtx_nickname) Fangtx_user = null;
    if (Fangtx_user) {
      try { localStorage.setItem('Fangtx_user', JSON.stringify(Fangtx_user)); } catch (Fangtx_error) { console.warn(Fangtx_error); }
    }
  }
  Fangtx_fillProfileDetail(Fangtx_user);
}

Fangtx_initProfileDetail();
