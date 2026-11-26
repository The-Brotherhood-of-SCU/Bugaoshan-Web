export interface Feature {
  id: string
  title: string
  desc: string
  icon: string
}

export const features: Feature[] = [
  {
    id: 'study',
    title: '学业助手',
    desc: '课表、成绩、日历导出与培养方案，集中管理学习进度。',
    icon: 'calendar',
  },
  {
    id: 'campus',
    title: '校园查询',
    desc: '考表、体测、空闲教室、校园网设备与无感认证，随时查询。',
    icon: 'search',
  },
  {
    id: 'life',
    title: '校园生活',
    desc: '校园卡、网费与电费余额，一处查看历史变化。',
    icon: 'wallet',
  },
  {
    id: 'library',
    title: '图书馆打印',
    desc: '上传文档后到馆内终端刷校园卡确认，打印任务与扫描件统一管理。',
    icon: 'printer',
  },
  {
    id: 'booking',
    title: '活动室预约',
    desc: '望江校区研究生活动室在线预约，记录可查、按权限取消。',
    icon: 'door',
  },
  {
    id: 'personal',
    title: '信息与个性',
    desc: '聚合校园通知，并提供主题、字体与 Dock 定制。',
    icon: 'palette',
  },
]
