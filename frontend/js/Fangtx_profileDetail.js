/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/** 资料页所有真实字段均来自 /api/user/me（token 鉴权），未登录不读取任何用户数据 */
function Fangtx_fillProfileDetail(Fangtx_user) {
  const Fangtx_login = !!Fangtx_user;
  const Fangtx_set = function (Fangtx_id, Fangtx_value) {
    const Fangtx_node = document.getElementById(Fangtx_id);
    if (Fangtx_node) Fangtx_node.textContent = Fangtx_value;
  };

  Fangtx_applyAvatar('Fangtx_detailAvatarImg', Fangtx_user);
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

  /* 修改密码、退出登录按钮只在已登录时显示 */
  const Fangtx_changePwdBtn = document.getElementById('Fangtx_changePwdBtn');
  if (Fangtx_changePwdBtn) Fangtx_changePwdBtn.style.display = Fangtx_login ? 'block' : 'none';
  const Fangtx_logoutBtn = document.getElementById('Fangtx_logoutBtn');
  if (Fangtx_logoutBtn) Fangtx_logoutBtn.style.display = Fangtx_login ? 'block' : 'none';
}

/* ============ 修改密码：直接调用真实后端接口，不经过本地降级 ============ */
function Fangtx_setPwdError(Fangtx_message) {
  const Fangtx_errorNode = document.getElementById('Fangtx_pwdError');
  if (Fangtx_errorNode) Fangtx_errorNode.textContent = Fangtx_message || '';
}

function Fangtx_openPwdModal() {
  const Fangtx_mask = document.getElementById('Fangtx_pwdModalMask');
  if (!Fangtx_mask) return;
  ['Fangtx_pwdCurrent', 'Fangtx_pwdNew', 'Fangtx_pwdConfirm'].forEach(function (Fangtx_id) {
    const Fangtx_input = document.getElementById(Fangtx_id);
    if (Fangtx_input) Fangtx_input.value = '';
  });
  Fangtx_setPwdError('');
  Fangtx_mask.classList.add('Fangtx_open');
  const Fangtx_current = document.getElementById('Fangtx_pwdCurrent');
  if (Fangtx_current) Fangtx_current.focus();
}

function Fangtx_closePwdModal() {
  const Fangtx_mask = document.getElementById('Fangtx_pwdModalMask');
  if (Fangtx_mask) Fangtx_mask.classList.remove('Fangtx_open');
}

async function Fangtx_submitPasswordChange() {
  const Fangtx_current = String((document.getElementById('Fangtx_pwdCurrent') || {}).value || '');
  const Fangtx_new = String((document.getElementById('Fangtx_pwdNew') || {}).value || '');
  const Fangtx_confirm = String((document.getElementById('Fangtx_pwdConfirm') || {}).value || '');
  Fangtx_setPwdError('');
  if (!Fangtx_current) { Fangtx_setPwdError('请输入原密码'); return; }
  if (!/^.{6,20}$/.test(Fangtx_new)) { Fangtx_setPwdError('新密码长度需为6-20位'); return; }
  if (Fangtx_new !== Fangtx_confirm) { Fangtx_setPwdError('两次输入的新密码不一致'); return; }

  const Fangtx_saveBtn = document.getElementById('Fangtx_pwdSave');
  if (Fangtx_saveBtn) { Fangtx_saveBtn.disabled = true; Fangtx_saveBtn.textContent = '提交中…'; }
  try {
    let Fangtx_url = '/api/user/change-password';
    if (location.protocol === 'file:') Fangtx_url = 'http://localhost:8733' + Fangtx_url;
    const Fangtx_token = Fangtx_getToken();
    const Fangtx_response = await fetch(Fangtx_url, {
      method: 'POST',
      headers: Object.assign(
        { 'Content-Type': 'application/json' },
        Fangtx_token ? { Authorization: 'Bearer ' + Fangtx_token } : {}
      ),
      body: JSON.stringify({
        currentPassword: Fangtx_current,
        newPassword: Fangtx_new,
        confirmPassword: Fangtx_confirm
      })
    });
    const Fangtx_result = await Fangtx_response.json();
    if (Fangtx_result && Fangtx_result.code === 0) {
      Fangtx_closePwdModal();
      Fangtx_showToast('密码修改成功');
      return;
    }
    if (Fangtx_result && Fangtx_result.code === 401) {
      Fangtx_setPwdError('登录已失效，请重新登录');
      Fangtx_clearAuth();
      setTimeout(function () { location.href = 'login.html'; }, 1000);
      return;
    }
    Fangtx_setPwdError((Fangtx_result && (Fangtx_result.message || Fangtx_result.msg)) || '修改失败，请稍后重试');
  } catch (Fangtx_error) {
    console.error('[Fangtx] 修改密码请求失败：', Fangtx_error);
    Fangtx_setPwdError('无法连接服务器，修改密码需连接数据库服务后重试');
  } finally {
    if (Fangtx_saveBtn) { Fangtx_saveBtn.disabled = false; Fangtx_saveBtn.textContent = '确认修改'; }
  }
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

  /* 退出登录：清除登录态（含本地书架镜像按账号隔离），提示后跳登录页 */
  const Fangtx_logoutBtn = document.getElementById('Fangtx_logoutBtn');
  if (Fangtx_logoutBtn) {
    Fangtx_logoutBtn.addEventListener('click', function () {
      Fangtx_clearAuth();
      Fangtx_showToast('已退出登录');
      setTimeout(function () { location.href = 'login.html'; }, 700);
    });
  }

  /* 修改密码弹窗事件 */
  const Fangtx_changePwdBtn = document.getElementById('Fangtx_changePwdBtn');
  if (Fangtx_changePwdBtn) Fangtx_changePwdBtn.addEventListener('click', Fangtx_openPwdModal);
  const Fangtx_pwdModalClose = document.getElementById('Fangtx_pwdModalClose');
  if (Fangtx_pwdModalClose) Fangtx_pwdModalClose.addEventListener('click', Fangtx_closePwdModal);
  const Fangtx_pwdCancel = document.getElementById('Fangtx_pwdCancel');
  if (Fangtx_pwdCancel) Fangtx_pwdCancel.addEventListener('click', Fangtx_closePwdModal);
  const Fangtx_pwdModalMask = document.getElementById('Fangtx_pwdModalMask');
  if (Fangtx_pwdModalMask) {
    Fangtx_pwdModalMask.addEventListener('click', function (Fangtx_event) {
      if (Fangtx_event.target.id === 'Fangtx_pwdModalMask') Fangtx_closePwdModal();
    });
  }
  const Fangtx_pwdSave = document.getElementById('Fangtx_pwdSave');
  if (Fangtx_pwdSave) Fangtx_pwdSave.addEventListener('click', Fangtx_submitPasswordChange);
  ['Fangtx_pwdCurrent', 'Fangtx_pwdNew', 'Fangtx_pwdConfirm'].forEach(function (Fangtx_id) {
    const Fangtx_input = document.getElementById(Fangtx_id);
    if (Fangtx_input) {
      Fangtx_input.addEventListener('keydown', function (Fangtx_event) {
        if (Fangtx_event.key === 'Enter') Fangtx_submitPasswordChange();
      });
    }
  });
}

Fangtx_initProfileDetail();
