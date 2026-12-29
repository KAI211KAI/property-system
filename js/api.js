/**
 * 统一请求封装：根据 CONFIG.USE_MOCK 决定走模拟数据还是真实后端。
 * 真实后端返回统一结构 { code, message, data }，此处解包 data；
 * code 非 200 时抛出异常，由调用方 catch 后提示。
 */
async function request(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body;

  // 模拟模式：调用 mock.js 中的 mockRequest
  if (CONFIG.USE_MOCK) {
    const res = mockRequest(path, { method, body });
    if (res.code !== 200) {
      const err = new Error(res.message || '操作失败');
      err.code = res.code;
      throw err;
    }
    return res.data;
  }

  // 真实模式：请求后端
  const token = localStorage.getItem('token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;

  let resp;
  try {
    resp = await fetch(CONFIG.API_BASE + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch (e) {
    throw new Error('无法连接后端服务，请确认已启动 Spring Boot 并检查 CONFIG.API_BASE');
  }

  const json = await resp.json();
  if (json.code !== 200) {
    const err = new Error(json.message || '操作失败');
    err.code = json.code;
    throw err;
  }
  return json.data;
}

// 便捷方法
const http = {
  get: (path, params) => {
    if (params) {
      const qs = Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null && v !== '')
        .map(([k, v]) => `${k}=${encodeURIComponent(v)}`)
        .join('&');
      return request(qs ? `${path}?${qs}` : path, { method: 'GET' });
    }
    return request(path, { method: 'GET' });
  },
  post: (path, body) => request(path, { method: 'POST', body }),
  put: (path, body) => request(path, { method: 'PUT', body }),
  del: (path) => request(path, { method: 'DELETE' }),
};
