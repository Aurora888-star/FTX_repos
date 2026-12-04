/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });

document.getElementById('Fangtx_loginForm').addEventListener('submit', async function (Fangtx_event) {
  Fangtx_event.preventDefault();
  const Fangtx_username = document.getElementById('Fangtx_username').value.trim();
  const Fangtx_password = document.getElementById('Fangtx_password').value;
  const Fangtx_tip = document.getElementById('Fangtx_formTip');

  const Fangtx_error = Fangtx_validate([
    { value: Fangtx_username, label: '用户名', pattern: /^[a-zA-Z0-9_]{3,20}$/, tip: '用户名需为3-20位字母、数字或下划线' },
    { value: Fangtx_password, label: '密码', pattern: /^.{6,20}$/, tip: '密码长度需为6-20位' }
  ]);
  if (Fangtx_error) { Fangtx_tip.textContent = Fangtx_error; return; }
  Fangtx_tip.textContent = '';

  /* 表单校验通过后调用登录接口，token 由公共模块统一保存 */
  const Fangtx_result = await Fangtx_fetchData('/api/user/login', {
    method: 'POST',
    body: { username: Fangtx_username, password: Fangtx_password }
  });
  if (!Fangtx_result) {
    Fangtx_tip.textContent = '登录失败，请检查用户名或密码';
    return;
  }
  Fangtx_setAuth(Fangtx_result.token, Fangtx_result.user);
  Fangtx_showToast('登录成功，欢迎回来');
  const Fangtx_returnUrl = new URLSearchParams(location.search).get('returnUrl');
  setTimeout(function () {
    location.href = Fangtx_returnUrl && Fangtx_returnUrl.indexOf('login.html') < 0 ? decodeURIComponent(Fangtx_returnUrl) : 'index.html';
  }, 600);
});
