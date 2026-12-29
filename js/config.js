/**
 * 前端全局配置与数据字典
 * 说明：本项目为前后端分离；前端为纯静态页面，后端为 Spring Boot。
 *   - USE_MOCK = true  时使用前端内置模拟数据（无需启动后端，可直接打开 / 部署 GitHub Pages 演示）
 *   - USE_MOCK = false 时请求真实后端接口（需先启动 MySQL 与 Spring Boot）
 */
const CONFIG = {
  // 后端接口地址：一体化部署到后端 static 时改为 ''
  API_BASE: 'http://localhost:8080',
  // 是否使用模拟数据
  USE_MOCK: true,
};

/** 数据字典：状态/类型等取值 -> 中文展示 */
const DICT = {
  role: { ADMIN: '管理员', STAFF: '物业工作人员', OWNER: '业主' },
  repairStatus: {
    WAIT_ASSIGN: '待派单', ASSIGNED: '已派单', PROCESSING: '处理中',
    FINISHED: '已完成', EVALUATED: '已评价', CANCELED: '已取消',
  },
  repairType: ['水电', '门窗', '电梯', '公共设施', '其他'],
  priority: { 1: '普通', 2: '紧急' },
  billStatus: { UNPAID: '未缴', PAID: '已缴', OVERDUE: '逾期' },
  feeType: ['物业费', '停车费', '水电费'],
  payMethod: ['现金', '转账', '线上'],
  parkingStatus: { FREE: '空闲', BOUND: '已绑定', DISABLED: '停用' },
  parkingType: ['固定', '临时'],
  visitorStatus: { IN: '在访', OUT: '已离场' },
  relation: ['产权人', '租户', '家属'],
  houseStatus: { 0: '空置', 1: '入住' },
  noticeType: ['通知', '停水停电', '安全提示'],
};
