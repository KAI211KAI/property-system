/**
 * 登录页逻辑：提交账号密码，成功后保存 Token 与用户信息并跳转主界面。
 */
const $ = (sel) => document.querySelector(sel);

function toast(message, type = 'success') {
  const box = $('#toast');
  const item = document.createElement('div');
  item.className = 'toast-item ' + type;
  item.textContent = message;
  box.appendChild(item);
  setTimeout(() => item.remove(), 2600);
}

document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = $('#username').value.trim();
  const password = $('#password').value.trim();
  if (!username || !password) { toast('请输入账号和密码', 'error'); return; }

  const btn = $('#login-btn');
  btn.disabled = true;
  btn.textContent = '登录中…';
  try {
    const data = await http.post('/api/auth/login', { username, password });
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    location.href = 'index.html';
  } catch (err) {
    toast(err.message || '登录失败', 'error');
    btn.disabled = false;
    btn.textContent = '登 录';
  }
});
