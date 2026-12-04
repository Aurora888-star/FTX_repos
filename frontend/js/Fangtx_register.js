/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });

document.getElementById('Fangtx_registerForm').addEventListener('submit', async function (Fangtx_event) {
  Fangtx_event.preventDefault();
  const Fangtx_username = document.getElementById('Fangtx_username').value.trim();
  const Fangtx_nickname = document.getElementById('Fangtx_nickname').value.trim();
  const Fangtx_password = document.getElementById('Fangtx_password').value;
  const Fangtx_confirm = document.getElementById('Fangtx_confirm').value;
  const Fangtx_email = document.getElementById('Fangtx_email').value.trim();
  const Fangtx_phone = document.getElementById('Fangtx_phone').value.trim();
  const Fangtx_tip = document.getElementById('Fangtx_formTip');

  const Fangtx_error = Fangtx_validate([
    { value: Fangtx_username, label: '用户名', pattern: /^[a-zA-Z0-9_]{3,20}$/, tip: '用户名需为3-20位字母、数字或下划线' },
    { value: Fangtx_nickname, label: '昵称' },
    { value: Fangtx_password, label: '密码', pattern: /^.{6,20}$/, tip: '密码长度需为6-20位' },
    { value: Fangtx_confirm, label: '确认密码' },
    { value: Fangtx_email, label: '邮箱', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, tip: '邮箱格式不正确', optional: true },
    { value: Fangtx_phone, label: '手机号', pattern: /^1[3-9]\d{9}$/, tip: '手机号为11位数字', optional: true }
  ]);
  if (Fangtx_error) { Fangtx_tip.textContent = Fangtx_error; return; }
  if (Fangtx_password !== Fangtx_confirm) { Fangtx_tip.textContent = '两次输入的密码不一致'; return; }
  Fangtx_tip.textContent = '';

  const Fangtx_registered = await Fangtx_fetchData('/api/user/register', {
    method: 'POST',
    body: { username: Fangtx_username, nickname: Fangtx_nickname, password: Fangtx_password, email: Fangtx_email, phone: Fangtx_phone }
  });
  if (!Fangtx_registered) {
    Fangtx_tip.textContent = '注册失败，用户名可能已被占用';
    return;
  }

  /* 注册成功后自动登录，保持登录态 */
  const Fangtx_logged = await Fangtx_fetchData('/api/user/login', {
    method: 'POST',
    body: { username: Fangtx_username, password: Fangtx_password }
  });
  if (Fangtx_logged) Fangtx_setAuth(Fangtx_logged.token, Fangtx_logged.user);
  Fangtx_showToast('注册成功，已自动登录');
  setTimeout(function () { location.href = 'index.html'; }, 600);
});
