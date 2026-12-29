/**
 * 前端内置模拟数据（USE_MOCK = true 时启用）
 * 数据与数据库初始脚本保持一致，便于离线演示与部署到 GitHub Pages。
 */

// ---------- 模拟数据 ----------
const MockData = {
  users: [
    { id: 1, username: 'admin', password: 'admin123', realName: '系统管理员', phone: '13900000001', role: 'ADMIN' },
    { id: 2, username: 'staff01', password: 'staff123', realName: '王师傅', phone: '13900000002', role: 'STAFF' },
    { id: 3, username: 'owner01', password: 'owner123', realName: '张伟', phone: '13800000001', role: 'OWNER' },
    { id: 4, username: 'owner02', password: 'owner123', realName: '李娜', phone: '13800000002', role: 'OWNER' },
    { id: 5, username: 'staff02', password: 'staff123', realName: '刘工', phone: '13900000003', role: 'STAFF' },
  ],
  buildings: [
    { id: 1, name: '1号楼', floors: 18, units: 2, remark: '南侧' },
    { id: 2, name: '2号楼', floors: 18, units: 2, remark: '南侧' },
    { id: 3, name: '3号楼', floors: 20, units: 2, remark: '北侧' },
    { id: 4, name: '5号楼', floors: 22, units: 3, remark: '北侧' },
    { id: 5, name: '6号楼', floors: 22, units: 3, remark: '西侧' },
  ],
  houses: [
    { id: 1, buildingId: 1, unitNo: '1', roomNo: '101', area: 89.5, houseType: '两室一厅', status: 1 },
    { id: 2, buildingId: 1, unitNo: '1', roomNo: '102', area: 89.5, houseType: '两室一厅', status: 1 },
    { id: 3, buildingId: 1, unitNo: '2', roomNo: '201', area: 120.0, houseType: '三室两厅', status: 1 },
    { id: 4, buildingId: 2, unitNo: '1', roomNo: '101', area: 89.5, houseType: '两室一厅', status: 1 },
    { id: 5, buildingId: 2, unitNo: '1', roomNo: '301', area: 120.0, houseType: '三室两厅', status: 1 },
    { id: 6, buildingId: 3, unitNo: '1', roomNo: '101', area: 76.0, houseType: '两室一厅', status: 0 },
    { id: 7, buildingId: 3, unitNo: '2', roomNo: '502', area: 120.0, houseType: '三室两厅', status: 0 },
    { id: 8, buildingId: 4, unitNo: '1', roomNo: '101', area: 89.5, houseType: '两室一厅', status: 0 },
    { id: 9, buildingId: 4, unitNo: '2', roomNo: '201', area: 76.0, houseType: '两室一厅', status: 0 },
    { id: 10, buildingId: 5, unitNo: '1', roomNo: '101', area: 89.5, houseType: '两室一厅', status: 0 },
  ],
  owners: [
    { id: 1, userId: 3, name: '张伟', idCard: '110101199001011234', phone: '13800000001', houseId: 1, relation: '产权人', checkInDate: '2020-03-01' },
    { id: 2, userId: 4, name: '李娜', idCard: '110101199202022345', phone: '13800000002', houseId: 3, relation: '产权人', checkInDate: '2021-06-15' },
  ],
  repairs: [
    { id: 1, orderNo: 'WX20251220001', ownerId: 1, houseId: 1, type: '水电', content: '厨房水管漏水，地面有积水', images: '', priority: 2, status: 'WAIT_ASSIGN', assignStaffId: null, expectTime: '2025-12-21 10:00:00', assignTime: null, finishTime: null, handleResult: null, evaluateScore: null, evaluateContent: null, createTime: '2025-12-20 09:20:00' },
    { id: 2, orderNo: 'WX20251220002', ownerId: 2, houseId: 3, type: '门窗', content: '卧室窗户关不严，有漏风', images: '', priority: 1, status: 'WAIT_ASSIGN', assignStaffId: null, expectTime: '2025-12-22 14:00:00', assignTime: null, finishTime: null, handleResult: null, evaluateScore: null, evaluateContent: null, createTime: '2025-12-20 11:30:00' },
    { id: 3, orderNo: 'WX20251215001', ownerId: 1, houseId: 1, type: '门窗', content: '入户门锁有异响', images: '', priority: 1, status: 'ASSIGNED', assignStaffId: 5, expectTime: '2025-12-17 14:00:00', assignTime: '2025-12-15 11:00:00', finishTime: null, handleResult: null, evaluateScore: null, evaluateContent: null, createTime: '2025-12-15 10:30:00' },
    { id: 4, orderNo: 'WX20251214001', ownerId: 2, houseId: 3, type: '电梯', content: '电梯运行有异响，需检修', images: '', priority: 2, status: 'PROCESSING', assignStaffId: 2, expectTime: '2025-12-15 09:00:00', assignTime: '2025-12-14 15:00:00', finishTime: null, handleResult: null, evaluateScore: null, evaluateContent: null, createTime: '2025-12-14 14:00:00' },
    { id: 5, orderNo: 'WX20251210001', ownerId: 2, houseId: 3, type: '公共设施', content: '楼道照明灯不亮', images: '', priority: 1, status: 'FINISHED', assignStaffId: 2, expectTime: '2025-12-11 10:00:00', assignTime: '2025-12-10 16:00:00', finishTime: '2025-12-11 09:30:00', handleResult: '已更换灯泡', evaluateScore: null, evaluateContent: null, createTime: '2025-12-10 15:00:00' },
    { id: 6, orderNo: 'WX20251208001', ownerId: 1, houseId: 1, type: '水电', content: '卫生间下水道堵塞', images: '', priority: 1, status: 'EVALUATED', assignStaffId: 5, expectTime: '2025-12-09 10:00:00', assignTime: '2025-12-08 16:00:00', finishTime: '2025-12-09 11:00:00', handleResult: '已疏通', evaluateScore: 5, evaluateContent: '处理及时，服务好', createTime: '2025-12-08 10:00:00' },
    { id: 7, orderNo: 'WX20251205001', ownerId: 1, houseId: 1, type: '其他', content: '阳台有渗水痕迹', images: '', priority: 1, status: 'CANCELED', assignStaffId: null, expectTime: null, assignTime: null, finishTime: null, handleResult: null, evaluateScore: null, evaluateContent: null, createTime: '2025-12-05 09:00:00' },
  ],
  bills: [
    { id: 1, billNo: 'B2025120001', houseId: 1, ownerId: 1, feeType: '物业费', period: '202512', amount: 268.50, status: 'UNPAID', dueDate: '2025-12-31', payTime: null, payMethod: null },
    { id: 2, billNo: 'B2025120002', houseId: 3, ownerId: 2, feeType: '物业费', period: '202512', amount: 360.00, status: 'PAID', dueDate: '2025-12-31', payTime: '2025-12-15 10:20:00', payMethod: '线上' },
    { id: 3, billNo: 'B2025110001', houseId: 1, ownerId: 1, feeType: '物业费', period: '202511', amount: 268.50, status: 'OVERDUE', dueDate: '2025-11-30', payTime: null, payMethod: null },
    { id: 4, billNo: 'B2025120003', houseId: 1, ownerId: 1, feeType: '停车费', period: '202512', amount: 300.00, status: 'UNPAID', dueDate: '2025-12-31', payTime: null, payMethod: null },
    { id: 5, billNo: 'B2025120004', houseId: 3, ownerId: 2, feeType: '停车费', period: '202512', amount: 300.00, status: 'PAID', dueDate: '2025-12-31', payTime: '2025-12-14 09:00:00', payMethod: '转账' },
    { id: 6, billNo: 'B2025110002', houseId: 3, ownerId: 2, feeType: '水电费', period: '202511', amount: 128.40, status: 'OVERDUE', dueDate: '2025-11-30', payTime: null, payMethod: null },
  ],
  parking: [
    { id: 1, spaceNo: 'A-001', area: 'A区地下一层', type: '固定', ownerId: 1, houseId: 1, plateNo: '京A12345', monthlyFee: 300.00, status: 'BOUND', bindTime: '2024-01-01 10:00:00' },
    { id: 2, spaceNo: 'A-002', area: 'A区地下一层', type: '固定', ownerId: 2, houseId: 3, plateNo: '京B67890', monthlyFee: 300.00, status: 'BOUND', bindTime: '2024-03-10 10:00:00' },
    { id: 3, spaceNo: 'A-003', area: 'A区地下一层', type: '固定', ownerId: null, houseId: null, plateNo: null, monthlyFee: 300.00, status: 'FREE', bindTime: null },
    { id: 4, spaceNo: 'A-004', area: 'A区地下一层', type: '临时', ownerId: null, houseId: null, plateNo: null, monthlyFee: 200.00, status: 'FREE', bindTime: null },
    { id: 5, spaceNo: 'B-101', area: 'B区地下二层', type: '固定', ownerId: null, houseId: null, plateNo: null, monthlyFee: 350.00, status: 'FREE', bindTime: null },
    { id: 6, spaceNo: 'B-102', area: 'B区地下二层', type: '固定', ownerId: null, houseId: null, plateNo: null, monthlyFee: 350.00, status: 'DISABLED', bindTime: null },
  ],
  visitors: [
    { id: 1, visitorName: '赵明', phone: '13700000001', houseId: 1, visitReason: '探亲', plateNo: '京C11111', enterTime: '2025-12-20 10:00:00', leaveTime: null, registerStaffId: 2, status: 'IN' },
    { id: 2, visitorName: '孙芳', phone: '13700000002', houseId: 3, visitReason: '维修', plateNo: '', enterTime: '2025-12-19 14:00:00', leaveTime: '2025-12-19 16:30:00', registerStaffId: 2, status: 'OUT' },
    { id: 3, visitorName: '周杰', phone: '13700000003', houseId: 1, visitReason: '访友', plateNo: '京C22222', enterTime: '2025-12-18 09:00:00', leaveTime: '2025-12-18 12:00:00', registerStaffId: 5, status: 'OUT' },
  ],
  notices: [
    { id: 1, title: '关于小区冬季供暖试水的通知', content: '定于本周六上午进行供暖试水，请各户留人观察，如发现跑冒滴漏请及时报修。', type: '通知', publisherId: 1, publisherName: '系统管理员', publishTime: '2025-12-18 09:00:00', status: 1, viewCount: 23 },
    { id: 2, title: '12月20日部分楼栋临时停电通知', content: '因线路检修，12月20日 13:00-16:00 1、2号楼临时停电，请提前做好准备。', type: '停水停电', publisherId: 1, publisherName: '系统管理员', publishTime: '2025-12-17 10:00:00', status: 1, viewCount: 41 },
    { id: 3, title: '冬季防火安全提示', content: '冬季天干物燥，请勿在楼道堆放杂物，注意用电安全。', type: '安全提示', publisherId: 1, publisherName: '系统管理员', publishTime: '2025-12-10 08:30:00', status: 1, viewCount: 56 },
    { id: 4, title: '小区出入口道闸升级公告', content: '小区南门道闸已完成升级，车辆出入请减速慢行。', type: '通知', publisherId: 1, publisherName: '系统管理员', publishTime: '2025-11-28 15:00:00', status: 0, viewCount: 88 },
  ],
};

// 模拟会话状态
let mockCurrentUser = null;
let mockIdSeq = 1000;

function now() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
}

function houseAddress(houseId) {
  const h = MockData.houses.find((x) => x.id === Number(houseId));
  if (!h) return '';
  const b = MockData.buildings.find((x) => x.id === Number(h.buildingId));
  return `${b ? b.name : ''}${h.unitNo}单元${h.roomNo}室`;
}

function paginate(list, pageNum, pageSize) {
  const pn = Math.max(1, Number(pageNum) || 1);
  const ps = Math.min(100, Math.max(1, Number(pageSize) || 10));
  const start = (pn - 1) * ps;
  return { total: list.length, pageNum: pn, pageSize: ps, records: list.slice(start, start + ps) };
}

function ok(message, data) { return { code: 200, message: message || '操作成功', data }; }
function fail(message) { return { code: 400, message, data: null }; }

function maskIdCard(idCard) {
  if (!idCard) return idCard;
  return idCard.slice(0, 6) + '********' + idCard.slice(-4);
}

function enrichRepair(r) {
  const owner = MockData.owners.find((o) => o.id === r.ownerId);
  const staff = MockData.users.find((u) => u.id === r.assignStaffId);
  return { ...r, ownerName: owner ? owner.name : '', houseAddress: houseAddress(r.houseId), assignStaffName: staff ? staff.realName : '' };
}
function enrichBill(b) {
  const owner = MockData.owners.find((o) => o.id === b.ownerId);
  return { ...b, ownerName: owner ? owner.name : '', houseAddress: houseAddress(b.houseId) };
}
function enrichParking(sp) {
  const owner = MockData.owners.find((o) => o.id === sp.ownerId);
  return { ...sp, ownerName: owner ? owner.name : '', houseAddress: sp.houseId ? houseAddress(sp.houseId) : '' };
}
function enrichVisitor(v) {
  const staff = MockData.users.find((u) => u.id === v.registerStaffId);
  return { ...v, houseAddress: houseAddress(v.houseId), registerStaffName: staff ? staff.realName : '' };
}
function enrichOwner(o) {
  const house = MockData.houses.find((h) => h.id === o.houseId);
  return { ...o, houseAddress: houseAddress(o.houseId), houseStatus: house ? house.status : null, idCard: maskIdCard(o.idCard) };
}

function buildStats() {
  const pendingAssign = MockData.repairs.filter((r) => r.status === 'WAIT_ASSIGN').length;
  const processing = MockData.repairs.filter((r) => r.status === 'PROCESSING').length;
  const visitorsIn = MockData.visitors.filter((v) => v.status === 'IN').length;
  const billSummary = { receivable: 0, paid: 0, unpaid: 0, overdue: 0 };
  MockData.bills.forEach((b) => {
    if (b.status === 'OVERDUE') { billSummary.overdue += b.amount; return; }
    billSummary.receivable += b.amount;
    if (b.status === 'PAID') billSummary.paid += b.amount; else billSummary.unpaid += b.amount;
  });
  const orderTypeDistribution = {};
  MockData.repairs.forEach((r) => { orderTypeDistribution[r.type] = (orderTypeDistribution[r.type] || 0) + 1; });
  const paymentRate = ['202507', '202508', '202509', '202510', '202511', '202512'].map((m) => {
    const bs = MockData.bills.filter((b) => b.period === m);
    const paid = bs.filter((b) => b.status === 'PAID').length;
    return { month: m, total: bs.length, paid, rate: bs.length ? Number((paid / bs.length * 100).toFixed(1)) : 0 };
  });
  const recentOrders = MockData.repairs.slice().sort((a, b) => (b.createTime < a.createTime ? -1 : 1)).slice(0, 5).map(enrichRepair);
  return { pendingAssign, processing, visitorsIn, billSummary, orderTypeDistribution, paymentRate, recentOrders };
}

// 模拟请求路由
function mockRequest(path, opts = {}) {
  const method = (opts.method || 'GET').toUpperCase();
  const body = opts.body || {};
  const [url, queryStr] = path.split('?');
  const query = {};
  if (queryStr) {
    queryStr.split('&').forEach((kv) => {
      const i = kv.indexOf('=');
      if (i > 0) query[decodeURIComponent(kv.slice(0, i))] = decodeURIComponent(kv.slice(i + 1));
    });
  }
  const req = { ...body, ...query };

  // 认证
  if (method === 'POST' && url === '/api/auth/login') {
    const u = MockData.users.find((x) => x.username === req.username && x.password === req.password);
    if (!u) return fail('账号或密码错误');
    mockCurrentUser = u;
    return ok('登录成功', { token: 'mock-token-' + u.role, user: { id: u.id, username: u.username, realName: u.realName, phone: u.phone, role: u.role } });
  }
  if (method === 'POST' && url === '/api/auth/logout') { mockCurrentUser = null; return ok('注销成功', null); }
  if (method === 'GET' && url === '/api/auth/me') {
    if (!mockCurrentUser) return { code: 401, message: '未登录', data: null };
    const u = mockCurrentUser;
    return ok(null, { id: u.id, username: u.username, realName: u.realName, phone: u.phone, role: u.role });
  }

  // 楼栋 / 工作人员
  if (method === 'GET' && url === '/api/buildings') return ok(null, MockData.buildings);
  if (method === 'GET' && url === '/api/users/staff') {
    return ok(null, MockData.users.filter((u) => u.role === 'STAFF').map((u) => ({ id: u.id, username: u.username, realName: u.realName, phone: u.phone, role: u.role })));
  }
  if (method === 'GET' && url === '/api/houses/page') {
    const list = MockData.houses.map((h) => {
      const b = MockData.buildings.find((x) => x.id === h.buildingId);
      return { ...h, buildingName: b ? b.name : '' };
    });
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }

  // 统计
  if (method === 'GET' && url === '/api/stats/overview') return ok(null, buildStats());

  // 业主
  if (method === 'GET' && url === '/api/owners/page') {
    let list = MockData.owners.map(enrichOwner);
    if (req.name) list = list.filter((o) => o.name.includes(req.name));
    if (req.buildingId) {
      const houseIds = MockData.houses.filter((h) => h.buildingId === Number(req.buildingId)).map((h) => h.id);
      list = list.filter((o) => houseIds.includes(o.houseId));
    }
    if (req.relation) list = list.filter((o) => o.relation === req.relation);
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }
  if (method === 'GET' && url === '/api/owners/me') {
    const o = MockData.owners.find((x) => x.userId === mockCurrentUser.id);
    return ok(null, o ? { ...o, houseAddress: houseAddress(o.houseId), houseStatus: (MockData.houses.find((h) => h.id === o.houseId) || {}).status } : null);
  }
  if (method === 'POST' && url === '/api/owners') {
    MockData.owners.push({ id: ++mockIdSeq, userId: null, name: req.name, idCard: req.idCard, phone: req.phone, houseId: Number(req.houseId), relation: req.relation, checkInDate: req.checkInDate || null });
    return ok('保存成功', null);
  }

  // 报修工单
  if (method === 'GET' && url === '/api/repairs/page') {
    let list = MockData.repairs.map(enrichRepair);
    if (mockCurrentUser.role === 'OWNER') {
      const o = MockData.owners.find((x) => x.userId === mockCurrentUser.id);
      list = list.filter((r) => r.ownerId === o.id);
    }
    if (req.status) list = list.filter((r) => r.status === req.status);
    if (req.type) list = list.filter((r) => r.type === req.type);
    list.sort((a, b) => (b.createTime < a.createTime ? -1 : 1));
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }
  if (method === 'POST' && url === '/api/repairs') {
    const o = MockData.owners.find((x) => x.userId === mockCurrentUser.id);
    MockData.repairs.push({ id: ++mockIdSeq, orderNo: 'WX' + Date.now(), ownerId: o.id, houseId: o.houseId, type: req.type, content: req.content, images: req.images || '', priority: Number(req.priority) || 1, status: 'WAIT_ASSIGN', assignStaffId: null, expectTime: req.expectTime || null, assignTime: null, finishTime: null, handleResult: null, evaluateScore: null, evaluateContent: null, createTime: now() });
    return ok('报修提交成功', null);
  }
  const repairAction = url.match(/^\/api\/repairs\/(\d+)\/(assign|start|finish|cancel)$/);
  if (method === 'PUT' && repairAction) {
    const r = MockData.repairs.find((x) => x.id === Number(repairAction[1]));
    const act = repairAction[2];
    if (act === 'assign') { r.status = 'ASSIGNED'; r.assignStaffId = Number(req.staffId); r.assignTime = now(); }
    else if (act === 'start') { r.status = 'PROCESSING'; }
    else if (act === 'finish') { r.status = 'FINISHED'; r.handleResult = req.handleResult; r.finishTime = now(); }
    else if (act === 'cancel') { r.status = 'CANCELED'; }
    return ok(null, null);
  }
  const repairEval = url.match(/^\/api\/repairs\/(\d+)\/evaluate$/);
  if (method === 'POST' && repairEval) {
    const r = MockData.repairs.find((x) => x.id === Number(repairEval[1]));
    r.status = 'EVALUATED'; r.evaluateScore = Number(req.score); r.evaluateContent = req.content;
    return ok(null, null);
  }

  // 账单
  if (method === 'GET' && url === '/api/bills/page') {
    let list = MockData.bills.map(enrichBill);
    if (mockCurrentUser.role === 'OWNER') {
      const o = MockData.owners.find((x) => x.userId === mockCurrentUser.id);
      list = list.filter((b) => b.ownerId === o.id);
    }
    if (req.status) list = list.filter((b) => b.status === req.status);
    if (req.feeType) list = list.filter((b) => b.feeType === req.feeType);
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }
  const billPay = url.match(/^\/api\/bills\/(\d+)\/pay$/);
  if (method === 'POST' && billPay) {
    const b = MockData.bills.find((x) => x.id === Number(billPay[1]));
    b.status = 'PAID'; b.payTime = now(); b.payMethod = req.payMethod || '线上';
    return ok('缴费成功', null);
  }

  // 车位
  if (method === 'GET' && url === '/api/parking/page') {
    let list = MockData.parking.map(enrichParking);
    if (req.status) list = list.filter((sp) => sp.status === req.status);
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }
  if (method === 'GET' && url === '/api/parking/me') {
    const o = MockData.owners.find((x) => x.userId === mockCurrentUser.id);
    return ok(null, MockData.parking.filter((sp) => sp.houseId === o.houseId).map(enrichParking));
  }
  if (method === 'POST' && url === '/api/parking') {
    MockData.parking.push({ id: ++mockIdSeq, spaceNo: req.spaceNo, area: req.area, type: req.type, ownerId: null, houseId: null, plateNo: null, monthlyFee: Number(req.monthlyFee) || 0, status: 'FREE', bindTime: null });
    return ok('新增成功', null);
  }
  const parkingBind = url.match(/^\/api\/parking\/(\d+)\/bind$/);
  if (method === 'PUT' && parkingBind) {
    const sp = MockData.parking.find((x) => x.id === Number(parkingBind[1]));
    const o = MockData.owners.find((x) => x.id === Number(req.ownerId));
    sp.status = 'BOUND'; sp.ownerId = o.id; sp.houseId = o.houseId; sp.plateNo = req.plateNo; sp.bindTime = now();
    return ok(null, null);
  }
  const parkingRelease = url.match(/^\/api\/parking\/(\d+)\/release$/);
  if (method === 'PUT' && parkingRelease) {
    const sp = MockData.parking.find((x) => x.id === Number(parkingRelease[1]));
    sp.status = 'FREE'; sp.ownerId = null; sp.houseId = null; sp.plateNo = null; sp.bindTime = null;
    return ok(null, null);
  }

  // 访客
  if (method === 'GET' && url === '/api/visitors/page') {
    let list = MockData.visitors.map(enrichVisitor);
    if (req.status) list = list.filter((v) => v.status === req.status);
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }
  if (method === 'POST' && url === '/api/visitors') {
    const houseId = mockCurrentUser.role === 'OWNER' ? MockData.owners.find((x) => x.userId === mockCurrentUser.id).houseId : Number(req.houseId);
    MockData.visitors.push({ id: ++mockIdSeq, visitorName: req.visitorName, phone: req.phone, houseId, visitReason: req.visitReason, plateNo: req.plateNo || '', enterTime: now(), leaveTime: null, registerStaffId: mockCurrentUser.id, status: 'IN' });
    return ok('登记成功', null);
  }
  const visitorLeave = url.match(/^\/api\/visitors\/(\d+)\/leave$/);
  if (method === 'PUT' && visitorLeave) {
    const v = MockData.visitors.find((x) => x.id === Number(visitorLeave[1]));
    v.status = 'OUT'; v.leaveTime = now();
    return ok(null, null);
  }

  // 公告
  if (method === 'GET' && url === '/api/notices/page') {
    let list = MockData.notices.filter((n) => n.status === 1);
    if (req.type) list = list.filter((n) => n.type === req.type);
    return ok(null, paginate(list, req.pageNum, req.pageSize));
  }
  if (method === 'GET' && /^\/api\/notices\/\d+$/.test(url)) {
    const id = Number(url.split('/').pop());
    const n = MockData.notices.find((x) => x.id === id);
    n.viewCount += 1;
    return ok(null, { ...n });
  }
  if (method === 'POST' && url === '/api/notices') {
    MockData.notices.push({ id: ++mockIdSeq, title: req.title, content: req.content, type: req.type, publisherId: mockCurrentUser.id, publisherName: mockCurrentUser.realName, publishTime: now(), status: 1, viewCount: 0 });
    return ok('发布成功', null);
  }
  const noticeDown = url.match(/^\/api\/notices\/(\d+)$/);
  if (method === 'DELETE' && noticeDown) {
    const n = MockData.notices.find((x) => x.id === Number(noticeDown[1]));
    n.status = 0;
    return ok(null, null);
  }

  return fail('模拟接口未实现: ' + method + ' ' + url);
}
