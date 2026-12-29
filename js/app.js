/**
 * 应用主逻辑：鉴权、路由、10 个界面视图渲染与交互。
 * 技术栈：原生 HTML/CSS/JS，通过 fetch 调用后端 RESTful 接口（或走模拟数据）。
 */

/* ============================================================
   工具函数
   ============================================================ */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function toast(message, type = 'success') {
  const box = $('#toast');
  const item = document.createElement('div');
  item.className = 'toast-item ' + type;
  item.textContent = message;
  box.appendChild(item);
  setTimeout(() => item.remove(), 2600);
}

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function fmtMoney(n) {
  const v = Number(n || 0);
  return '¥' + v.toFixed(2);
}

// 缩短时间显示：yyyy-MM-dd HH:mm:ss -> MM-dd HH:mm
function shortTime(s) {
  if (!s) return '-';
  return String(s).length > 10 ? String(s).slice(5, 16) : s;
}

function dict(v, map) { return (map && map[v]) != null ? map[v] : (v == null ? '-' : v); }

function statusBadge(status, map) {
  const cls = {
    WAIT_ASSIGN: 'badge-amber', ASSIGNED: 'badge-blue', PROCESSING: 'badge-blue', FINISHED: 'badge-green', EVALUATED: 'badge-purple', CANCELED: 'badge-gray',
    UNPAID: 'badge-amber', PAID: 'badge-green', OVERDUE: 'badge-red',
    FREE: 'badge-green', BOUND: 'badge-blue', DISABLED: 'badge-gray',
    IN: 'badge-green', OUT: 'badge-gray',
  }[status] || 'badge-gray';
  return `<span class="badge ${cls}">${dict(status, map)}</span>`;
}

function paginationHtml(page) {
  if (!page) return '';
  return `<div class="pagination">
    <span>共 ${page.total} 条</span>
    <button data-action="prev" data-page="${page.pageNum}" ${page.pageNum <= 1 ? 'disabled' : ''}>上一页</button>
    <span>第 ${page.pageNum} 页</span>
    <button data-action="next" data-page="${page.pageNum}" data-total="${page.total}" data-size="${page.pageSize}" ${page.pageNum * page.pageSize >= page.total ? 'disabled' : ''}>下一页</button>
  </div>`;
}

/* ============================================================
   鉴权与当前用户
   ============================================================ */
function currentUser() {
  try { return JSON.parse(localStorage.getItem('user') || 'null'); } catch (e) { return null; }
}
function requireAuth() {
  if (!currentUser()) { location.href = 'login.html'; }
}
function logout() {
  http.post('/api/auth/logout').catch(() => {});
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  location.href = 'login.html';
}

/* ============================================================
   菜单与路由
   ============================================================ */
const MENUS = [
  { key: 'dashboard', label: '工作台', icon: '📊', roles: ['ADMIN', 'STAFF'] },
  { key: 'owners', label: '业主档案', icon: '👥', roles: ['ADMIN', 'STAFF'] },
  { key: 'repairs', label: '报修工单', icon: '🔧', roles: ['ADMIN', 'STAFF', 'OWNER'] },
  { key: 'bills', label: '费用账单', icon: '💰', roles: ['ADMIN', 'STAFF', 'OWNER'] },
  { key: 'parking', label: '车位管理', icon: '🅿️', roles: ['ADMIN', 'STAFF', 'OWNER'] },
  { key: 'visitors', label: '访客登记', icon: '🚪', roles: ['ADMIN', 'STAFF', 'OWNER'] },
  { key: 'notices', label: '公告管理', icon: '📢', roles: ['ADMIN', 'STAFF', 'OWNER'] },
  { key: 'permissions', label: '权限配置', icon: '🔐', roles: ['ADMIN'] },
  { key: 'integration', label: '联调说明', icon: '🔗', roles: ['ADMIN', 'STAFF', 'OWNER'] },
];

let state = { repairs: { status: '', type: '', pageNum: 1, pageSize: 8 }, bills: { status: '', feeType: '', pageNum: 1, pageSize: 8 }, owners: { pageNum: 1, pageSize: 8 }, parking: { status: '', pageNum: 1, pageSize: 12 }, visitors: { pageNum: 1, pageSize: 8 }, notices: { pageNum: 1, pageSize: 8 } };

function renderSidebar(active) {
  const u = currentUser();
  $('#sidebar-nav').innerHTML = MENUS.filter((m) => m.roles.includes(u.role)).map((m) =>
    `<a href="#/${m.key}" class="${m.key === active ? 'active' : ''}"><span class="ic">${m.icon}</span>${m.label}</a>`
  ).join('');
  $('#user-name').textContent = u.realName;
  $('#user-role').textContent = dict(u.role, DICT.role);
  $('#user-avatar').textContent = (u.realName || '?').slice(0, 1);
}

function route() {
  requireAuth();
  const hash = (location.hash || '#/dashboard').replace('#/', '');
  const u = currentUser();
  const menu = MENUS.find((m) => m.key === hash);
  const key = (menu && menu.roles.includes(u.role)) ? hash : (MENUS.find((m) => m.roles.includes(u.role)) || MENUS[0]).key;
  if (key !== hash) { location.hash = '#/' + key; return; }

  renderSidebar(key);
  const titles = { dashboard: '工作台', owners: '业主档案', repairs: '报修工单', bills: '费用账单', parking: '车位管理', visitors: '访客登记', notices: '公告管理', permissions: '权限配置', integration: '前后端联调说明' };
  $('#crumb').textContent = titles[key] || '';

  const view = $('#view');
  view.innerHTML = '<div class="empty">加载中…</div>';
  const renderers = { dashboard: viewDashboard, owners: viewOwners, repairs: viewRepairs, bills: viewBills, parking: viewParking, visitors: viewVisitors, notices: viewNotices, permissions: viewPermissions, integration: viewIntegration };
  renderers[key](view).catch((e) => { view.innerHTML = `<div class="empty">加载失败：${esc(e.message)}</div>`; });
}

/* ============================================================
   视图：工作台
   ============================================================ */
async function viewDashboard(view) {
  const data = await http.get('/api/stats/overview');
  const bs = data.billSummary || {};
  view.innerHTML = `
    <div class="kpi-grid">
      <div class="kpi kpi-blue"><div class="kpi-label">待派单工单</div><div class="kpi-value">${data.pendingAssign}</div></div>
      <div class="kpi kpi-orange"><div class="kpi-label">处理中工单</div><div class="kpi-value">${data.processing}</div></div>
      <div class="kpi kpi-green"><div class="kpi-label">在访人数</div><div class="kpi-value">${data.visitorsIn}</div></div>
      <div class="kpi kpi-red"><div class="kpi-label">待缴金额</div><div class="kpi-value">${fmtMoney(bs.unpaid)}</div><div class="kpi-extra">逾期 ${fmtMoney(bs.overdue)}</div></div>
    </div>
    <div class="grid-2">
      <div class="card"><div class="card-title">工单类型分布</div><div id="chart-type" class="chart-box"></div></div>
      <div class="card"><div class="card-title">近六个月缴费率</div><div id="chart-pay" class="chart-box"></div></div>
    </div>
    <div class="card">
      <div class="card-title">最近工单</div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>工单号</th><th>类型</th><th>内容</th><th>业主</th><th>状态</th><th>提交时间</th></tr></thead>
        <tbody>${(data.recentOrders || []).map((r) => `<tr><td>${esc(r.orderNo)}</td><td>${esc(r.type)}</td><td>${esc(r.content)}</td><td>${esc(r.ownerName)}</td><td>${statusBadge(r.status, DICT.repairStatus)}</td><td>${shortTime(r.createTime)}</td></tr>`).join('') || '<tr><td colspan="6" class="empty">暂无工单</td></tr>'}</tbody>
      </table></div>
    </div>`;
  renderCharts(data);
}

function renderCharts(data) {
  if (!window.echarts) { return; }
  const typeDist = data.orderTypeDistribution || {};
  const typeNames = Object.keys(typeDist);
  if (typeNames.length) {
    const c1 = echarts.init($('#chart-type'));
    c1.setOption({
      tooltip: { trigger: 'item' },
      series: [{ type: 'pie', radius: ['42%', '68%'], data: typeNames.map((t) => ({ name: t, value: typeDist[t] })), label: { formatter: '{b}: {c}' } }],
      color: ['#2f6bff', '#16a34a', '#f59e0b', '#8b5cf6', '#ef4444'],
    });
  }
  const pay = data.paymentRate || [];
  if (pay.length) {
    const c2 = echarts.init($('#chart-pay'));
    c2.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: 40, right: 20, top: 30, bottom: 30 },
      xAxis: { type: 'category', data: pay.map((p) => p.month.slice(4) + '月') },
      yAxis: { type: 'value', max: 100, axisLabel: { formatter: '{value}%' } },
      series: [{ type: 'line', smooth: true, data: pay.map((p) => p.rate), areaStyle: { opacity: .15 }, itemStyle: { color: '#2f6bff' } }],
    });
  }
}

/* ============================================================
   视图：业主档案
   ============================================================ */
async function viewOwners(view) {
  const buildings = await http.get('/api/buildings');
  const st = state.owners;
  const data = await http.get('/api/owners/page', { pageNum: st.pageNum, pageSize: st.pageSize, name: st.name, buildingId: st.buildingId, relation: st.relation });
  view.innerHTML = `
    <div class="page-title">业主档案</div><div class="page-desc">按姓名、楼栋与房屋关系查询，身份证号统一脱敏。</div>
    <div class="card">
      <div class="toolbar">
        <input class="form-control" id="owner-name" placeholder="业主姓名" value="${esc(st.name || '')}">
        <select class="form-control" id="owner-building"><option value="">全部楼栋</option>${buildings.map((b) => `<option value="${b.id}" ${st.buildingId == b.id ? 'selected' : ''}>${esc(b.name)}</option>`).join('')}</select>
        <select class="form-control" id="owner-relation"><option value="">全部关系</option>${DICT.relation.map((r) => `<option value="${r}" ${st.relation === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
        <button class="btn btn-primary btn-sm" data-action="owner-search">查询</button>
        <span class="spacer"></span>
        <button class="btn btn-primary btn-sm" data-action="owner-add">新增业主</button>
      </div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>姓名</th><th>楼栋房号</th><th>联系电话</th><th>与房屋关系</th><th>入住状态</th><th>身份证号</th><th>操作</th></tr></thead>
        <tbody>${data.records.map((o) => `<tr><td>${esc(o.name)}</td><td>${esc(o.houseAddress)}</td><td>${esc(o.phone)}</td><td>${esc(o.relation)}</td><td>${dict(o.houseStatus, DICT.houseStatus)}</td><td>${esc(o.idCard)}</td><td><button class="btn btn-ghost btn-sm" data-action="owner-edit" data-id="${o.id}">编辑</button></td></tr>`).join('') || '<tr><td colspan="7" class="empty">暂无业主</td></tr>'}</tbody>
      </table></div>
      ${paginationHtml(data)}
    </div>`;
}

/* ============================================================
   视图：报修工单
   ============================================================ */
async function viewRepairs(view) {
  const u = currentUser();
  const st = state.repairs;
  const data = await http.get('/api/repairs/page', { pageNum: st.pageNum, pageSize: st.pageSize, status: st.status, type: st.type });
  const tabs = [['', '全部'], ['WAIT_ASSIGN', '待派单'], ['ASSIGNED', '已派单'], ['PROCESSING', '处理中'], ['FINISHED', '已完成'], ['EVALUATED', '已评价'], ['CANCELED', '已取消']];
  view.innerHTML = `
    <div class="page-title">报修工单</div><div class="page-desc">工单状态流转：待派单 → 已派单 → 处理中 → 已完成 → 已评价。</div>
    <div class="card">
      <div class="tabs">${tabs.map(([k, label]) => `<button class="tab ${st.status === k ? 'active' : ''}" data-action="repair-tab" data-status="${k}">${label}</button>`).join('')}</div>
      <div class="toolbar">
        <select class="form-control" id="repair-type"><option value="">全部类型</option>${DICT.repairType.map((t) => `<option value="${t}" ${st.type === t ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <button class="btn btn-primary btn-sm" data-action="repair-search">查询</button>
        <span class="spacer"></span>
        ${u.role === 'OWNER' ? '<button class="btn btn-primary btn-sm" data-action="repair-add">提交报修</button>' : ''}
      </div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>工单号</th><th>类型</th><th>内容</th><th>房屋</th><th>业主</th><th>紧急程度</th><th>状态</th><th>提交时间</th><th>操作</th></tr></thead>
        <tbody>${data.records.map((r) => repairRow(r, u)).join('') || '<tr><td colspan="9" class="empty">暂无工单</td></tr>'}</tbody>
      </table></div>
      ${paginationHtml(data)}
    </div>`;
}

function repairRow(r, u) {
  const urgent = r.priority === 2 ? '<span class="corner corner-urgent">紧急</span>' : '';
  const actions = [];
  if ((u.role === 'STAFF' || u.role === 'ADMIN') && r.status === 'WAIT_ASSIGN') actions.push(`<button class="btn btn-primary btn-sm" data-action="repair-assign" data-id="${r.id}">派单</button>`);
  if (u.role === 'STAFF' && r.status === 'ASSIGNED') actions.push(`<button class="btn btn-primary btn-sm" data-action="repair-start" data-id="${r.id}">开始处理</button>`);
  if (u.role === 'STAFF' && r.status === 'PROCESSING') actions.push(`<button class="btn btn-primary btn-sm" data-action="repair-finish" data-id="${r.id}">完成</button>`);
  if (u.role === 'OWNER' && r.status === 'FINISHED') actions.push(`<button class="btn btn-ghost btn-sm" data-action="repair-evaluate" data-id="${r.id}">评价</button>`);
  if (u.role === 'OWNER' && (r.status === 'WAIT_ASSIGN' || r.status === 'ASSIGNED')) actions.push(`<button class="btn btn-danger btn-sm" data-action="repair-cancel" data-id="${r.id}">撤销</button>`);
  return `<tr><td>${esc(r.orderNo)}</td><td>${esc(r.type)}</td><td>${esc(r.content)}</td><td>${esc(r.houseAddress)}</td><td>${esc(r.ownerName)}</td><td>${dict(r.priority, DICT.priority)}${urgent}</td><td>${statusBadge(r.status, DICT.repairStatus)}</td><td>${shortTime(r.createTime)}</td><td>${actions.join(' ')}</td></tr>`;
}

/* ============================================================
   视图：费用账单
   ============================================================ */
async function viewBills(view) {
  const u = currentUser();
  const st = state.bills;
  const data = await http.get('/api/bills/page', { pageNum: st.pageNum, pageSize: st.pageSize, status: st.status, feeType: st.feeType });
  const sum = { UNPAID: 0, PAID: 0, OVERDUE: 0 };
  data.records.forEach((b) => { if (sum[b.status] != null) sum[b.status] += Number(b.amount); });
  view.innerHTML = `
    <div class="page-title">费用账单</div><div class="page-desc">账单缴费：未缴 → 已缴；逾期账单进入欠费清单。</div>
    <div class="kpi-grid">
      <div class="kpi kpi-blue"><div class="kpi-label">未缴金额</div><div class="kpi-value">${fmtMoney(sum.UNPAID)}</div></div>
      <div class="kpi kpi-green"><div class="kpi-label">已缴金额</div><div class="kpi-value">${fmtMoney(sum.PAID)}</div></div>
      <div class="kpi kpi-red"><div class="kpi-label">逾期金额</div><div class="kpi-value">${fmtMoney(sum.OVERDUE)}</div></div>
    </div>
    <div class="card">
      <div class="toolbar">
        <select class="form-control" id="bill-status"><option value="">全部状态</option>${Object.entries(DICT.billStatus).map(([k, v]) => `<option value="${k}" ${st.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
        <select class="form-control" id="bill-type"><option value="">全部类型</option>${DICT.feeType.map((t) => `<option value="${t}" ${st.feeType === t ? 'selected' : ''}>${t}</option>`).join('')}</select>
        <button class="btn btn-primary btn-sm" data-action="bill-search">查询</button>
      </div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>账单号</th><th>房屋</th><th>业主</th><th>费用类型</th><th>所属期</th><th>金额</th><th>状态</th><th>应缴日期</th><th>缴费方式</th><th>操作</th></tr></thead>
        <tbody>${data.records.map((b) => `<tr><td>${esc(b.billNo)}</td><td>${esc(b.houseAddress)}</td><td>${esc(b.ownerName)}</td><td>${esc(b.feeType)}</td><td>${esc(b.period)}</td><td>${fmtMoney(b.amount)}</td><td>${statusBadge(b.status, DICT.billStatus)}</td><td>${esc(b.dueDate)}</td><td>${esc(b.payMethod || '-')}</td><td>${u.role === 'OWNER' && b.status !== 'PAID' ? `<button class="btn btn-primary btn-sm" data-action="bill-pay" data-id="${b.id}" data-amount="${b.amount}">缴费</button>` : ''}</td></tr>`).join('') || '<tr><td colspan="10" class="empty">暂无账单</td></tr>'}</tbody>
      </table></div>
      ${paginationHtml(data)}
    </div>`;
}

/* ============================================================
   视图：车位管理
   ============================================================ */
async function viewParking(view) {
  const u = currentUser();
  const st = state.parking;
  const isOwner = u.role === 'OWNER';
  const data = isOwner ? { records: await http.get('/api/parking/me'), total: 0, pageNum: 1, pageSize: 100 }
    : await http.get('/api/parking/page', { pageNum: st.pageNum, pageSize: st.pageSize, status: st.status });
  const cards = (data.records || []).map((p) => `
    <div class="parking-card ${p.status.toLowerCase()}">
      <div class="space-no">${esc(p.spaceNo)}</div>
      <div>${statusBadge(p.status, DICT.parkingStatus)}</div>
      <div class="meta">区域：${esc(p.area)}<br>类型：${esc(p.type)}<br>月租：${fmtMoney(p.monthlyFee)}<br>业主：${esc(p.ownerName || '—')}<br>车牌：${esc(p.plateNo || '—')}<br>绑定时间：${shortTime(p.bindTime)}</div>
      ${!isOwner && p.status === 'FREE' ? `<button class="btn btn-primary btn-sm" style="margin-top:10px" data-action="parking-bind" data-id="${p.id}">绑定</button>` : ''}
      ${!isOwner && p.status === 'BOUND' ? `<button class="btn btn-danger btn-sm" style="margin-top:10px" data-action="parking-release" data-id="${p.id}">解绑</button>` : ''}
    </div>`).join('');
  view.innerHTML = `
    <div class="page-title">${isOwner ? '我的车位' : '车位管理'}</div><div class="page-desc">车位卡片网格：空闲（绿色）、已绑定（蓝色）、停用（灰色）。</div>
    <div class="card">
      ${!isOwner ? `<div class="toolbar"><select class="form-control" id="parking-status"><option value="">全部状态</option>${Object.entries(DICT.parkingStatus).map(([k, v]) => `<option value="${k}" ${st.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select><button class="btn btn-primary btn-sm" data-action="parking-search">查询</button><span class="spacer"></span><button class="btn btn-primary btn-sm" data-action="parking-add">新增车位</button></div>` : ''}
      <div class="parking-grid">${cards || '<div class="empty">暂无车位</div>'}</div>
      ${!isOwner ? paginationHtml(data) : ''}
    </div>`;
}

/* ============================================================
   视图：访客登记
   ============================================================ */
async function viewVisitors(view) {
  const u = currentUser();
  const st = state.visitors;
  const isOwner = u.role === 'OWNER';
  const data = isOwner ? { records: [], total: 0 } : await http.get('/api/visitors/page', { pageNum: st.pageNum, pageSize: st.pageSize, status: st.status });
  const rows = (data.records || []).map((v) => `<tr><td>${esc(v.visitorName)}</td><td>${esc(v.phone)}</td><td>${esc(v.houseAddress)}</td><td>${esc(v.visitReason || '-')}</td><td>${esc(v.plateNo || '-')}</td><td>${shortTime(v.enterTime)}</td><td>${statusBadge(v.status, DICT.visitorStatus)}</td><td>${v.status === 'IN' && (u.role === 'STAFF' || u.role === 'OWNER') ? `<button class="btn btn-ghost btn-sm" data-action="visitor-leave" data-id="${v.id}">登记离场</button>` : ''}</td></tr>`).join('');
  view.innerHTML = `
    <div class="page-title">访客登记</div><div class="page-desc">登记访客信息，离场时补录离开时间。</div>
    <div class="visitor-layout">
      <div class="card">
        <div class="card-title">访客记录</div>
        ${!isOwner ? `<div class="toolbar"><select class="form-control" id="visitor-status"><option value="">全部状态</option>${Object.entries(DICT.visitorStatus).map(([k, v]) => `<option value="${k}" ${st.status === k ? 'selected' : ''}>${v}</option>`).join('')}</select><button class="btn btn-primary btn-sm" data-action="visitor-search">查询</button></div>` : ''}
        <div class="table-wrap"><table class="table">
          <thead><tr><th>姓名</th><th>手机号</th><th>被访房屋</th><th>事由</th><th>车牌</th><th>到访时间</th><th>状态</th><th>操作</th></tr></thead>
          <tbody>${rows || '<tr><td colspan="8" class="empty">暂无记录</td></tr>'}</tbody>
        </table></div>
        ${!isOwner ? paginationHtml(data) : ''}
      </div>
      <div class="card">
        <div class="card-title">登记访客</div>
        <div class="form-group"><label>访客姓名</label><input class="form-control" id="v-name"></div>
        <div class="form-group"><label>手机号</label><input class="form-control" id="v-phone"></div>
        <div class="form-group"><label>来访事由</label><input class="form-control" id="v-reason"></div>
        <div class="form-group"><label>车牌号</label><input class="form-control" id="v-plate"></div>
        <button class="btn btn-primary btn-block" data-action="visitor-submit">提交登记</button>
      </div>
    </div>`;
}

/* ============================================================
   视图：公告管理
   ============================================================ */
async function viewNotices(view) {
  const u = currentUser();
  const st = state.notices;
  const data = await http.get('/api/notices/page', { pageNum: st.pageNum, pageSize: st.pageSize });
  const items = data.records.map((n) => `<div class="notice-item" data-action="notice-detail" data-id="${n.id}"><div class="t">${esc(n.title)}</div><div class="m">${dict(n.type, {})} · ${esc(n.publisherName)} · ${shortTime(n.publishTime)} · 浏览 ${n.viewCount}</div></div>`).join('');
  view.innerHTML = `
    <div class="page-title">公告管理</div><div class="page-desc">发布公告、查看详情与下线。</div>
    <div class="notice-layout">
      <div class="card"><div class="card-title">公告列表</div>${items || '<div class="empty">暂无公告</div>'}${paginationHtml(data)}</div>
      <div class="card"><div class="card-title">公告详情</div><div id="notice-detail-box" class="empty">点击左侧公告查看详情</div>${u.role === 'ADMIN' ? '<button class="btn btn-primary btn-block" style="margin-top:16px" data-action="notice-add">发布公告</button>' : ''}</div>
    </div>`;
}

/* ============================================================
   视图：权限配置
   ============================================================ */
function viewPermissions(view) {
  const matrix = [
    ['登录与个人信息', '可', '可', '可'],
    ['楼栋与房屋维护', '可', '—', '—'],
    ['业主档案维护与审核', '可', '可', '—'],
    ['提交报修', '—', '—', '可'],
    ['工单派单与处理', '可', '可', '—'],
    ['工单进度查询', '可', '可', '可（仅本人）'],
    ['账单生成与核对', '可', '可', '—'],
    ['账单查询与缴费', '可', '可', '可（仅本人房屋）'],
    ['车位维护与绑定', '可', '可', '—'],
    ['访客登记', '—', '可', '可（仅本人房屋）'],
    ['公告发布与管理', '可', '—', '—'],
    ['公告查看', '可', '可', '可'],
    ['统计看板', '可', '可', '—'],
  ];
  view.innerHTML = `
    <div class="page-title">权限配置</div><div class="page-desc">三类角色与功能权限矩阵，由拦截器校验 Token 与角色标识。</div>
    <div class="kpi-grid">
      <div class="kpi"><div class="kpi-label">管理员 ADMIN</div><div class="kpi-value" style="font-size:16px">维护楼栋、房屋、人员与公告</div></div>
      <div class="kpi"><div class="kpi-label">物业工作人员 STAFF</div><div class="kpi-value" style="font-size:16px">派单处理、录费缴费、车位访客</div></div>
      <div class="kpi"><div class="kpi-label">业主 OWNER</div><div class="kpi-value" style="font-size:16px">报修、缴费、查看公告、登记访客</div></div>
    </div>
    <div class="card"><div class="table-wrap"><table class="table perm-table">
      <thead><tr><th>功能</th><th>管理员</th><th>物业工作人员</th><th>业主</th></tr></thead>
      <tbody>${matrix.map((r) => `<tr><td>${r[0]}</td><td class="${r[1] === '可' ? 'yes' : 'no'}">${r[1]}</td><td class="${r[2] === '可' ? 'yes' : 'no'}">${r[2]}</td><td class="${r[3].startsWith('可') ? 'yes' : 'no'}">${r[3]}</td></tr>`).join('')}</tbody>
    </table></div></div>`;
}

/* ============================================================
   视图：前后端联调说明
   ============================================================ */
function viewIntegration(view) {
  view.innerHTML = `
    <div class="page-title">前后端联调说明</div><div class="page-desc">一次登录 + 一次带 Token 的业务请求的完整链路。</div>
    <div class="grid-2">
      <div class="card"><div class="card-title">登录链路</div>
        <ol style="padding-left:20px; line-height:2">
          <li>前端提交账号密码（POST /api/auth/login）</li>
          <li>AuthService 校验密码（BCrypt）</li>
          <li>签发 Token 并返回角色</li>
          <li>前端保存 Token 到 localStorage</li>
          <li>后续请求携带 Authorization 头</li>
          <li>TokenInterceptor 校验 Token 与角色</li>
          <li>返回业务数据或 401/403</li>
        </ol>
      </div>
      <div class="card"><div class="card-title">请求与响应结构</div>
        <pre style="background:#f8fafc;padding:16px;border-radius:10px;font-size:12.5px;overflow:auto">GET /api/repairs/page?pageNum=1&pageSize=8
Authorization: Bearer &lt;token&gt;

{
  "code": 200,
  "message": "操作成功",
  "data": {
    "total": 7,
    "pageNum": 1,
    "pageSize": 8,
    "records": [ { ... } ]
  }
}</pre>
      </div>
    </div>
    <div class="card"><div class="card-title">四层处理链路</div>
      <div class="table-wrap"><table class="table">
        <thead><tr><th>层</th><th>职责</th><th>示例</th></tr></thead>
        <tbody>
          <tr><td>Controller</td><td>接收参数、调用服务、返回统一结果</td><td>RepairController.page()</td></tr>
          <tr><td>Service</td><td>业务规则、状态流转、权限校验</td><td>RepairService.page()</td></tr>
          <tr><td>Mapper</td><td>数据访问（MyBatis-Plus）</td><td>RepairOrderMapper.selectPage()</td></tr>
          <tr><td>Result</td><td>统一返回体 { code, message, data }</td><td>Result.ok(data)</td></tr>
        </tbody>
      </table></div>
    </div>`;
}

/* ============================================================
   模态框
   ============================================================ */
function openModal(html) {
  const mask = $('#modal-mask');
  $('#modal-body').innerHTML = html;
  mask.classList.add('show');
}
function closeModal() { $('#modal-mask').classList.remove('show'); }

/* ============================================================
   全局事件处理
   ============================================================ */
document.addEventListener('click', async (e) => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const action = t.dataset.action;
  const id = t.dataset.id;

  // 分页
  if (action === 'prev' || action === 'next') {
    const key = { owners: 'owners', repairs: 'repairs', bills: 'bills', parking: 'parking', visitors: 'visitors', notices: 'notices' }[currentRouteKey()];
    if (!key) return;
    const st = state[key];
    if (action === 'prev') st.pageNum = Math.max(1, st.pageNum - 1);
    else st.pageNum = st.pageNum + 1;
    route();
    return;
  }

  // 导航页签/查询
  if (action === 'repair-tab') { state.repairs.status = t.dataset.status; state.repairs.pageNum = 1; route(); return; }
  if (action === 'owner-search') { state.owners.name = $('#owner-name').value; state.owners.buildingId = $('#owner-building').value; state.owners.relation = $('#owner-relation').value; state.owners.pageNum = 1; route(); return; }
  if (action === 'repair-search') { state.repairs.type = $('#repair-type').value; state.repairs.pageNum = 1; route(); return; }
  if (action === 'bill-search') { state.bills.status = $('#bill-status').value; state.bills.feeType = $('#bill-type').value; state.bills.pageNum = 1; route(); return; }
  if (action === 'parking-search') { state.parking.status = $('#parking-status').value; state.parking.pageNum = 1; route(); return; }
  if (action === 'visitor-search') { state.visitors.status = $('#visitor-status').value; state.visitors.pageNum = 1; route(); return; }

  if (action === 'close') { closeModal(); return; }

  try {
    // 业主
    if (action === 'owner-add') { await showOwnerForm(); }
    if (action === 'owner-edit') { await showOwnerForm(id); }
    if (action === 'owner-save') { await saveOwner(t.dataset.id); }

    // 报修
    if (action === 'repair-add') { openModal(repairFormHtml()); }
    if (action === 'repair-submit') { await submitRepair(); }
    if (action === 'repair-assign') { await showAssign(id); }
    if (action === 'repair-assign-save') { await doAssign(id); }
    if (action === 'repair-start') { await http.put(`/api/repairs/${id}/start`); toast('已开始处理'); route(); }
    if (action === 'repair-finish') { openModal(finishFormHtml(id)); }
    if (action === 'repair-finish-save') { await doFinish(id); }
    if (action === 'repair-evaluate') { openModal(evaluateFormHtml(id)); }
    if (action === 'repair-evaluate-save') { await doEvaluate(id); }
    if (action === 'repair-cancel') { await http.put(`/api/repairs/${id}/cancel`); toast('已撤销'); route(); }

    // 账单
    if (action === 'bill-pay') { openModal(payFormHtml(id, t.dataset.amount)); }
    if (action === 'bill-pay-save') { await doPay(id); }

    // 车位
    if (action === 'parking-add') { openModal(parkingFormHtml()); }
    if (action === 'parking-save') { await saveParking(); }
    if (action === 'parking-bind') { await showBind(id); }
    if (action === 'parking-bind-save') { await doBind(id); }
    if (action === 'parking-release') { await http.put(`/api/parking/${id}/release`); toast('已解绑'); route(); }

    // 访客
    if (action === 'visitor-submit') { await submitVisitor(); }
    if (action === 'visitor-leave') { await http.put(`/api/visitors/${id}/leave`); toast('已登记离场'); route(); }

    // 公告
    if (action === 'notice-add') { openModal(noticeFormHtml()); }
    if (action === 'notice-save') { await saveNotice(); }
    if (action === 'notice-detail') { await showNoticeDetail(id); }

    if (action === 'logout') { logout(); }
  } catch (err) {
    if (err.code === 401) { toast('登录已过期，请重新登录', 'error'); setTimeout(() => logout(), 1200); }
    else toast(err.message || '操作失败', 'error');
  }
});

function currentRouteKey() {
  const hash = (location.hash || '#/dashboard').replace('#/', '');
  return ['owners', 'repairs', 'bills', 'parking', 'visitors', 'notices'].includes(hash) ? hash : null;
}

/* ============================================================
   表单弹窗
   ============================================================ */
async function showOwnerForm(id) {
  const houses = await http.get('/api/houses/page', { pageNum: 1, pageSize: 100 });
  let o = { name: '', idCard: '', phone: '', houseId: '', relation: '产权人' };
  if (id) {
    const all = await http.get('/api/owners/page', { pageNum: 1, pageSize: 100 });
    const found = all.records.find((x) => x.id === Number(id));
    if (found) o = { ...o, name: found.name, phone: found.phone, houseId: found.houseId, relation: found.relation };
  }
  const houseOptions = houses.records.map((h) => `<option value="${h.id}" ${o.houseId == h.id ? 'selected' : ''}>${esc(h.buildingName)}${h.unitNo}单元${h.roomNo}室</option>`).join('');
  openModal(`<h3>${id ? '编辑业主' : '新增业主'}</h3>
    <div class="form-group"><label>姓名</label><input class="form-control" id="f-name" value="${esc(o.name)}"></div>
    <div class="form-group"><label>身份证号</label><input class="form-control" id="f-idcard" value="${esc(o.idCard)}" placeholder="${id ? '不修改请留空' : ''}"></div>
    <div class="form-group"><label>联系电话</label><input class="form-control" id="f-phone" value="${esc(o.phone)}"></div>
    <div class="form-group"><label>绑定房屋</label><select class="form-control" id="f-house">${houseOptions}</select></div>
    <div class="form-group"><label>与房屋关系</label><select class="form-control" id="f-relation">${DICT.relation.map((r) => `<option ${o.relation === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="owner-save" data-id="${id || ''}">保存</button></div>`);
}

async function saveOwner(id) {
  const body = { name: $('#f-name').value, phone: $('#f-phone').value, houseId: Number($('#f-house').value), relation: $('#f-relation').value, remark: '' };
  const idCard = $('#f-idcard').value.trim();
  if (idCard) body.idCard = idCard;
  else if (!id) { toast('请填写身份证号', 'error'); return; }
  if (id) await http.put('/api/owners/' + id, body);
  else await http.post('/api/owners', body);
  closeModal(); toast('保存成功'); route();
}

function repairFormHtml() {
  return `<h3>提交报修</h3>
    <div class="form-group"><label>报修类型</label><select class="form-control" id="f-type">${DICT.repairType.map((t) => `<option>${t}</option>`).join('')}</select></div>
    <div class="form-group"><label>问题描述</label><textarea class="form-control" id="f-content" rows="3"></textarea></div>
    <div class="form-group"><label>紧急程度</label><select class="form-control" id="f-priority"><option value="1">普通</option><option value="2">紧急</option></select></div>
    <div class="form-group"><label>预约上门时间</label><input class="form-control" id="f-expect" type="datetime-local"></div>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="repair-submit">提交</button></div>`;
}

async function submitRepair() {
  const expect = $('#f-expect').value ? $('#f-expect').value.replace('T', ' ') + ':00' : null;
  await http.post('/api/repairs', { type: $('#f-type').value, content: $('#f-content').value, priority: Number($('#f-priority').value), expectTime: expect });
  closeModal(); toast('报修提交成功'); route();
}

async function showAssign(id) {
  const staff = await http.get('/api/users/staff');
  openModal(`<h3>派单</h3>
    <div class="form-group"><label>处理人员</label><select class="form-control" id="f-staff">${staff.map((s) => `<option value="${s.id}">${esc(s.realName)}</option>`).join('')}</select></div>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="repair-assign-save" data-id="${id}">派单</button></div>`);
}
async function doAssign(id) {
  await http.put(`/api/repairs/${id}/assign?staffId=${$('#f-staff').value}`); closeModal(); toast('已派单'); route();
}

function finishFormHtml(id) {
  return `<h3>完成工单</h3><div class="form-group"><label>处理说明与结果</label><textarea class="form-control" id="f-result" rows="3"></textarea></div><div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="repair-finish-save" data-id="${id}">完成</button></div>`;
}
async function doFinish(id) {
  await http.put(`/api/repairs/${id}/finish?handleResult=${encodeURIComponent($('#f-result').value)}`); closeModal(); toast('已完成'); route();
}

function evaluateFormHtml(id) {
  return `<h3>评价工单</h3><div class="form-group"><label>评分（1-5）</label><select class="form-control" id="f-score">${[5, 4, 3, 2, 1].map((s) => `<option value="${s}">${s} 分</option>`).join('')}</select></div><div class="form-group"><label>评价内容</label><textarea class="form-control" id="f-econtent" rows="3"></textarea></div><div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="repair-evaluate-save" data-id="${id}">提交评价</button></div>`;
}
async function doEvaluate(id) {
  await http.post(`/api/repairs/${id}/evaluate?score=${$('#f-score').value}&content=${encodeURIComponent($('#f-econtent').value)}`); closeModal(); toast('已评价'); route();
}

function payFormHtml(id, amount) {
  return `<h3>缴费</h3><p style="margin-bottom:16px">应缴金额：<b style="color:var(--primary)">${fmtMoney(amount)}</b></p><div class="form-group"><label>缴费方式</label><select class="form-control" id="f-method">${DICT.payMethod.map((m) => `<option>${m}</option>`).join('')}</select></div><div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="bill-pay-save" data-id="${id}">确认缴费</button></div>`;
}
async function doPay(id) {
  await http.post(`/api/bills/${id}/pay?payMethod=${encodeURIComponent($('#f-method').value)}`); closeModal(); toast('缴费成功'); route();
}

function parkingFormHtml() {
  return `<h3>新增车位</h3>
    <div class="form-group"><label>车位编号</label><input class="form-control" id="f-space"></div>
    <div class="form-group"><label>所在区域</label><input class="form-control" id="f-area" value="A区地下一层"></div>
    <div class="form-group"><label>类型</label><select class="form-control" id="f-ptype">${DICT.parkingType.map((t) => `<option>${t}</option>`).join('')}</select></div>
    <div class="form-group"><label>月租金额</label><input class="form-control" id="f-fee" type="number" value="300"></div>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="parking-save">保存</button></div>`;
}
async function saveParking() {
  await http.post('/api/parking', { spaceNo: $('#f-space').value, area: $('#f-area').value, type: $('#f-ptype').value, monthlyFee: Number($('#f-fee').value), status: 'FREE' });
  closeModal(); toast('新增成功'); route();
}

async function showBind(id) {
  const owners = await http.get('/api/owners/page', { pageNum: 1, pageSize: 100 });
  openModal(`<h3>绑定车位</h3>
    <div class="form-group"><label>绑定业主</label><select class="form-control" id="f-owner">${owners.records.map((o) => `<option value="${o.id}">${esc(o.name)}（${esc(o.houseAddress)}）</option>`).join('')}</select></div>
    <div class="form-group"><label>车牌号</label><input class="form-control" id="f-plate" placeholder="如 京A12345"></div>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="parking-bind-save" data-id="${id}">绑定</button></div>`);
}
async function doBind(id) {
  await http.put(`/api/parking/${id}/bind?ownerId=${$('#f-owner').value}&plateNo=${encodeURIComponent($('#f-plate').value)}`); closeModal(); toast('绑定成功'); route();
}

async function submitVisitor() {
  await http.post('/api/visitors', { visitorName: $('#v-name').value, phone: $('#v-phone').value, visitReason: $('#v-reason').value, plateNo: $('#v-plate').value });
  toast('登记成功'); route();
}

function noticeFormHtml() {
  return `<h3>发布公告</h3>
    <div class="form-group"><label>标题</label><input class="form-control" id="f-title"></div>
    <div class="form-group"><label>类型</label><select class="form-control" id="f-ntype">${DICT.noticeType.map((t) => `<option>${t}</option>`).join('')}</select></div>
    <div class="form-group"><label>正文</label><textarea class="form-control" id="f-ncontent" rows="5"></textarea></div>
    <div class="modal-actions"><button class="btn btn-ghost" data-action="close">取消</button><button class="btn btn-primary" data-action="notice-save">发布</button></div>`;
}
async function saveNotice() {
  await http.post('/api/notices', { title: $('#f-title').value, type: $('#f-ntype').value, content: $('#f-ncontent').value });
  closeModal(); toast('发布成功'); route();
}

async function showNoticeDetail(id) {
  const n = await http.get('/api/notices/' + id);
  $('#notice-detail-box').innerHTML = `<h3 style="margin-bottom:6px">${esc(n.title)}</h3><div style="color:var(--text-dim);font-size:12px;margin-bottom:12px">${esc(n.type)} · ${esc(n.publisherName)} · ${esc(n.publishTime)}</div><p style="line-height:1.8;white-space:pre-wrap">${esc(n.content)}</p>`;
}

/* ============================================================
   初始化
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const mask = $('#modal-mask');
  if (mask) {
    mask.addEventListener('click', (e) => { if (e.target === mask) closeModal(); });
  }
  if (!$('#sidebar-nav')) return; // 登录页无主壳
  window.addEventListener('hashchange', route);
  route();
});
