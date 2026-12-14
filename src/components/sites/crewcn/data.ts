// Extracted real content from https://www.crewcn.com/ (2026-12-14)
export interface NavItem {
  label: string;
  href: string;
  title?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface SearchOptions {
  positions: SelectOption[];
  certificates: SelectOption[];
  shipTypes: SelectOption[];
  provinces: SelectOption[];
  publishTimes: SelectOption[];
}

export interface RecommendedItem {
  href: string;
  text: string;
  badgeColor: string;
  badge: string;
}

export interface SidebarLinkItem {
  href: string;
  title: string;
  display: string;
}

export interface JobRow {
  jobHref: string;
  position: string;
  cert: string;
  shipType: string;
  tonnage: string;
  route: string;
  companyHref: string;
  company: string;
  postedAt: string;
}

export interface ResumeRow {
  href: string;
  name: string;
  age: string;
  position: string;
  cert: string;
  experience: string;
  shipType: string;
  salary: string;
  hometown: string;
  updatedAt: string;
}

export interface NewsPanel {
  heading: string;
  moreHref: string;
  moreTitle: string;
  items: { href: string; title: string }[];
}

export interface FriendLink {
  href: string;
  title: string;
  label: string;
}

export const SOURCE_ORIGIN = "https://www.crewcn.com";

export const QUICK_TABS: NavItem[] = [
  { label: "最新船员招聘", href: "https://www.crewcn.com/qyzp/" },
  { label: "最新船员求职", href: "https://www.crewcn.com/hyrencai/" },
  { label: "招聘企业注册", href: "https://www.crewcn.com/comp/reg.asp" },
  { label: "船员求职注册", href: "https://www.crewcn.com/pers/reg.asp" },
];

export const NAV_ITEMS: NavItem[] = [
  { label: "本站首页", href: "/" },
  { label: "船员招聘", href: "https://www.crewcn.com/qyzp/", title: "船员招聘信息" },
  { label: "船员求职", href: "https://www.crewcn.com/hyrencai/", title: "船员求职信息" },
  { label: "推荐招聘", href: "https://www.crewcn.com/qyzp/vipzhaopin.asp", title: "推荐企业船员招聘信息" },
  { label: "高级船员", href: "https://www.crewcn.com/hyrencai/viphyrencai.asp", title: "高级船员求职信息" },
  { label: "企业公告", href: "https://www.crewcn.com/gonggao/", title: "所有企业公告" },
  { label: "所有企业", href: "https://www.crewcn.com/qiye.asp", title: "招聘企业库" },
  { label: "船员资讯", href: "https://www.crewcn.com/news/", title: "最新船员资讯" },
  { label: "资料下载", href: "https://www.crewcn.com/download/", title: "船员资料下载" },
];

export const FOOTER_LINKS: (NavItem & { highlight?: boolean })[] = [
  { label: "站内地图", href: "https://www.crewcn.com/maps.asp" },
  { label: "本站公告", href: "https://www.crewcn.com/rcnew.asp?typeid=1" },
  { label: "常见问题", href: "https://www.crewcn.com/rcnew.asp?typeid=2" },
  { label: "服务条款", href: "https://www.crewcn.com/Terms.asp" },
  { label: "隐私条款", href: "https://www.crewcn.com/privacy.asp" },
  { label: "会员服务", href: "https://www.crewcn.com/rmb.asp", highlight: true },
  { label: "广告服务", href: "https://www.crewcn.com/guanggao.asp" },
  { label: "关于我们", href: "https://www.crewcn.com/about.asp" },
  { label: "联系本站", href: "https://www.crewcn.com/contact.asp" },
  { label: "留言举报", href: "https://www.crewcn.com/news/guestbook.asp" },
];

export const SEARCH_OPTIONS: SearchOptions = {
  "positions": [
    {
      "value": "",
      "label": "----请选择----"
    },
    {
      "value": "船长",
      "label": "船长"
    },
    {
      "value": "新证船长",
      "label": "新证船长"
    },
    {
      "value": "见习船长",
      "label": "见习船长"
    },
    {
      "value": "大副",
      "label": "大副"
    },
    {
      "value": "新证大副",
      "label": "新证大副"
    },
    {
      "value": "见习大副",
      "label": "见习大副"
    },
    {
      "value": "二副",
      "label": "二副"
    },
    {
      "value": "新证二副",
      "label": "新证二副"
    },
    {
      "value": "三副",
      "label": "三副"
    },
    {
      "value": "新证三副",
      "label": "新证三副"
    },
    {
      "value": "白皮三副",
      "label": "白皮三副"
    },
    {
      "value": "驾助",
      "label": "驾助"
    },
    {
      "value": "水手长",
      "label": "水手长"
    },
    {
      "value": "副水手长",
      "label": "副水手长"
    },
    {
      "value": "高级水手",
      "label": "高级水手"
    },
    {
      "value": "水手",
      "label": "水手"
    },
    {
      "value": "新证水手",
      "label": "新证水手"
    },
    {
      "value": "一水",
      "label": "一水"
    },
    {
      "value": "二水",
      "label": "二水"
    },
    {
      "value": "见习水手",
      "label": "见习水手"
    },
    {
      "value": "水手+G",
      "label": "水手+G"
    },
    {
      "value": "GMDSS操作员",
      "label": "GMDSS操作员"
    },
    {
      "value": "引航员",
      "label": "引航员"
    },
    {
      "value": "轮机长",
      "label": "轮机长"
    },
    {
      "value": "新证轮机长",
      "label": "新证轮机长"
    },
    {
      "value": "见习轮机长",
      "label": "见习轮机长"
    },
    {
      "value": "大管轮",
      "label": "大管轮"
    },
    {
      "value": "新证大管轮",
      "label": "新证大管轮"
    },
    {
      "value": "见习大管轮",
      "label": "见习大管轮"
    },
    {
      "value": "二管轮",
      "label": "二管轮"
    },
    {
      "value": "新证二管轮",
      "label": "新证二管轮"
    },
    {
      "value": "三管轮",
      "label": "三管轮"
    },
    {
      "value": "新证三管轮",
      "label": "新证三管轮"
    },
    {
      "value": "白皮三管",
      "label": "白皮三管"
    },
    {
      "value": "轮助",
      "label": "轮助"
    },
    {
      "value": "机工长",
      "label": "机工长"
    },
    {
      "value": "高级机工",
      "label": "高级机工"
    },
    {
      "value": "机工",
      "label": "机工"
    },
    {
      "value": "新证机工",
      "label": "新证机工"
    },
    {
      "value": "见习机工",
      "label": "见习机工"
    },
    {
      "value": "电机员",
      "label": "电机员"
    },
    {
      "value": "电子电气员",
      "label": "电子电气员"
    },
    {
      "value": "新证电子电气员",
      "label": "新证电子电气员"
    },
    {
      "value": "见习电子电气员",
      "label": "见习电子电气员"
    },
    {
      "value": "电子技工",
      "label": "电子技工"
    },
    {
      "value": "新证电子技工",
      "label": "新证电子技工"
    },
    {
      "value": "见习电子技工",
      "label": "见习电子技工"
    },
    {
      "value": "电工",
      "label": "电工"
    },
    {
      "value": "气轨",
      "label": "气轨"
    },
    {
      "value": "货轨",
      "label": "货轨"
    },
    {
      "value": "见习货轨",
      "label": "见习货轨"
    },
    {
      "value": "铜匠",
      "label": "铜匠"
    },
    {
      "value": "泵匠",
      "label": "泵匠"
    },
    {
      "value": "木匠",
      "label": "木匠"
    },
    {
      "value": "大厨",
      "label": "大厨"
    },
    {
      "value": "二厨",
      "label": "二厨"
    },
    {
      "value": "船医",
      "label": "船医"
    },
    {
      "value": "海乘",
      "label": "海乘"
    },
    {
      "value": "邮轮服务人员",
      "label": "邮轮服务人员"
    },
    {
      "value": "服务生",
      "label": "服务生"
    },
    {
      "value": "地效翼船员",
      "label": "地效翼船员"
    },
    {
      "value": "游艇操作员",
      "label": "游艇操作员"
    },
    {
      "value": "摩托艇驾驶员",
      "label": "摩托艇驾驶员"
    },
    {
      "value": "海务管理",
      "label": "海务管理"
    },
    {
      "value": "机务管理",
      "label": "机务管理"
    },
    {
      "value": "岸基管理",
      "label": "岸基管理"
    },
    {
      "value": "航运教师",
      "label": "航运教师"
    },
    {
      "value": "船务人事经理",
      "label": "船务人事经理"
    },
    {
      "value": "陆上航运人才",
      "label": "陆上航运人才"
    },
    {
      "value": "操锚手",
      "label": "操锚手"
    },
    {
      "value": "操耙手",
      "label": "操耙手"
    },
    {
      "value": "抓机手",
      "label": "抓机手"
    },
    {
      "value": "吊机手",
      "label": "吊机手"
    },
    {
      "value": "澄水员",
      "label": "澄水员"
    },
    {
      "value": "保证工程师",
      "label": "保证工程师"
    },
    {
      "value": "起重总监",
      "label": "起重总监"
    },
    {
      "value": "起重指挥",
      "label": "起重指挥"
    },
    {
      "value": "起重机手",
      "label": "起重机手"
    },
    {
      "value": "起重指挥",
      "label": "起重指挥"
    },
    {
      "value": "起重司索",
      "label": "起重司索"
    },
    {
      "value": "打桩船相关",
      "label": "打桩船相关"
    },
    {
      "value": "打桩班长",
      "label": "打桩班长"
    },
    {
      "value": "打桩副班长",
      "label": "打桩副班长"
    },
    {
      "value": "打桩工",
      "label": "打桩工"
    },
    {
      "value": "测量",
      "label": "测量"
    },
    {
      "value": "钻并队长",
      "label": "钻并队长"
    },
    {
      "value": "司钻",
      "label": "司钻"
    },
    {
      "value": "副司钻",
      "label": "副司钻"
    },
    {
      "value": "机械师",
      "label": "机械师"
    },
    {
      "value": "电气师",
      "label": "电气师"
    },
    {
      "value": "油管操作手",
      "label": "油管操作手"
    },
    {
      "value": "油藏工程师",
      "label": "油藏工程师"
    },
    {
      "value": "完井工具工程师",
      "label": "完井工具工程师"
    },
    {
      "value": "完井工艺工程师",
      "label": "完井工艺工程师"
    },
    {
      "value": "其他",
      "label": "其他"
    }
  ],
  "certificates": [
    {
      "value": "",
      "label": "----请选择----"
    },
    {
      "value": "甲一",
      "label": "甲一"
    },
    {
      "value": "甲二",
      "label": "甲二"
    },
    {
      "value": "丙一",
      "label": "丙一"
    },
    {
      "value": "丙二",
      "label": "丙二"
    },
    {
      "value": "丁类",
      "label": "丁类"
    },
    {
      "value": "长江一",
      "label": "长江一"
    },
    {
      "value": "长江二",
      "label": "长江二"
    },
    {
      "value": "内河",
      "label": "内河"
    },
    {
      "value": "非自航",
      "label": "非自航"
    },
    {
      "value": "其他",
      "label": "其他"
    }
  ],
  "shipTypes": [
    {
      "value": "",
      "label": "----请选择----"
    },
    {
      "value": "均可",
      "label": "均可"
    },
    {
      "value": "散货船",
      "label": "散货船"
    },
    {
      "value": "杂货船",
      "label": "杂货船"
    },
    {
      "value": "多用途船",
      "label": "多用途船"
    },
    {
      "value": "集装箱船",
      "label": "集装箱船"
    },
    {
      "value": "油船",
      "label": "油船"
    },
    {
      "value": "油化船",
      "label": "油化船"
    },
    {
      "value": "化学品船",
      "label": "化学品船"
    },
    {
      "value": "液化气船",
      "label": "液化气船"
    },
    {
      "value": "LNG船",
      "label": "LNG船"
    },
    {
      "value": "高速船",
      "label": "高速船"
    },
    {
      "value": "运沙船",
      "label": "运沙船"
    },
    {
      "value": "驳船",
      "label": "驳船"
    },
    {
      "value": "拖船",
      "label": "拖船"
    },
    {
      "value": "港作拖船",
      "label": "港作拖船"
    },
    {
      "value": "三用拖船",
      "label": "三用拖船"
    },
    {
      "value": "三用工作船",
      "label": "三用工作船"
    },
    {
      "value": "近海供应船",
      "label": "近海供应船"
    },
    {
      "value": "风电安装船",
      "label": "风电安装船"
    },
    {
      "value": "非自航船",
      "label": "非自航船"
    },
    {
      "value": "抓斗船",
      "label": "抓斗船"
    },
    {
      "value": "耙吸船",
      "label": "耙吸船"
    },
    {
      "value": "挖泥船",
      "label": "挖泥船"
    },
    {
      "value": "搅拌船",
      "label": "搅拌船"
    },
    {
      "value": "起重船",
      "label": "起重船"
    },
    {
      "value": "打桩船",
      "label": "打桩船"
    },
    {
      "value": "浮吊船",
      "label": "浮吊船"
    },
    {
      "value": "重吊船",
      "label": "重吊船"
    },
    {
      "value": "铺缆船",
      "label": "铺缆船"
    },
    {
      "value": "大件船",
      "label": "大件船"
    },
    {
      "value": "科考船",
      "label": "科考船"
    },
    {
      "value": "其他工程船",
      "label": "其他工程船"
    },
    {
      "value": "邮轮",
      "label": "邮轮"
    },
    {
      "value": "客船",
      "label": "客船"
    },
    {
      "value": "滚装船",
      "label": "滚装船"
    },
    {
      "value": "滚装客船",
      "label": "滚装客船"
    },
    {
      "value": "交通艇",
      "label": "交通艇"
    },
    {
      "value": "渔船",
      "label": "渔船"
    },
    {
      "value": "渔业辅助船",
      "label": "渔业辅助船"
    },
    {
      "value": "冷藏运输船",
      "label": "冷藏运输船"
    },
    {
      "value": "教学实习船",
      "label": "教学实习船"
    },
    {
      "value": "沥青船",
      "label": "沥青船"
    },
    {
      "value": "木材船",
      "label": "木材船"
    },
    {
      "value": "泵船",
      "label": "泵船"
    },
    {
      "value": "消防船",
      "label": "消防船"
    },
    {
      "value": "工作船",
      "label": "工作船"
    },
    {
      "value": "渔政船",
      "label": "渔政船"
    },
    {
      "value": "海监船",
      "label": "海监船"
    },
    {
      "value": "救援船",
      "label": "救援船"
    },
    {
      "value": "废船",
      "label": "废船"
    },
    {
      "value": "钻井平台",
      "label": "钻井平台"
    },
    {
      "value": "不上船",
      "label": "不上船"
    },
    {
      "value": "其他",
      "label": "其他"
    }
  ],
  "provinces": [
    {
      "value": "",
      "label": "----请选择----"
    },
    {
      "value": "山东",
      "label": "山东"
    },
    {
      "value": "江苏",
      "label": "江苏"
    },
    {
      "value": "浙江",
      "label": "浙江"
    },
    {
      "value": "上海",
      "label": "上海"
    },
    {
      "value": "福建",
      "label": "福建"
    },
    {
      "value": "广东",
      "label": "广东"
    },
    {
      "value": "天津",
      "label": "天津"
    },
    {
      "value": "河北",
      "label": "河北"
    },
    {
      "value": "辽宁",
      "label": "辽宁"
    },
    {
      "value": "湖北",
      "label": "湖北"
    },
    {
      "value": "安徽",
      "label": "安徽"
    },
    {
      "value": "海南",
      "label": "海南"
    },
    {
      "value": "河南",
      "label": "河南"
    },
    {
      "value": "广西",
      "label": "广西"
    },
    {
      "value": "重庆",
      "label": "重庆"
    },
    {
      "value": "吉林",
      "label": "吉林"
    },
    {
      "value": "北京",
      "label": "北京"
    },
    {
      "value": "江西",
      "label": "江西"
    },
    {
      "value": "湖南",
      "label": "湖南"
    },
    {
      "value": "甘肃",
      "label": "甘肃"
    },
    {
      "value": "贵州",
      "label": "贵州"
    },
    {
      "value": "黑龙江",
      "label": "黑龙江"
    },
    {
      "value": "香港",
      "label": "香港"
    },
    {
      "value": "澳门",
      "label": "澳门"
    },
    {
      "value": "内蒙古",
      "label": "内蒙古"
    },
    {
      "value": "宁夏",
      "label": "宁夏"
    },
    {
      "value": "青海",
      "label": "青海"
    },
    {
      "value": "山西",
      "label": "山西"
    },
    {
      "value": "陕西",
      "label": "陕西"
    },
    {
      "value": "四川",
      "label": "四川"
    },
    {
      "value": "云南",
      "label": "云南"
    },
    {
      "value": "台湾",
      "label": "台湾"
    },
    {
      "value": "新疆",
      "label": "新疆"
    },
    {
      "value": "西藏",
      "label": "西藏"
    },
    {
      "value": "钓鱼岛",
      "label": "钓鱼岛"
    },
    {
      "value": "南海",
      "label": "南海"
    },
    {
      "value": "海外",
      "label": "海外"
    }
  ],
  "publishTimes": [
    {
      "value": "",
      "label": "----请选择----"
    },
    {
      "value": "7",
      "label": "一周内"
    },
    {
      "value": "15",
      "label": "半月内"
    },
    {
      "value": "30",
      "label": "一个月内"
    },
    {
      "value": "60",
      "label": "二个月内"
    },
    {
      "value": "90",
      "label": "三个月内"
    },
    {
      "value": "183",
      "label": "半年内"
    },
    {
      "value": "366",
      "label": "一年内"
    }
  ]
};

export const RECOMMENDED_JOBS: RecommendedItem[] = [
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090596.html",
    "text": "甲一　轮机长　散货船　64000纸浆船吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090591.html",
    "text": "甲一　新证船长　散货船　70000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090584.html",
    "text": "甲一　高级机工　集装箱船　6600箱吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090582.html",
    "text": "甲一　高级水手　集装箱船　6600箱吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090580.html",
    "text": "丙一　水手　散货船　50000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090512.html",
    "text": "甲一　大副　散货船　76000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090507.html",
    "text": "丙一　轮机长　散货船　18000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090505.html",
    "text": "丙一　三管轮　散货船　35000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090498.html",
    "text": "丙一　船长　散货船　10000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090487.html",
    "text": "丙一　水手　散货船　23000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090481.html",
    "text": "丙一　二副　集装箱船　58000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090480.html",
    "text": "甲一　新证机工　散货船　50000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090471.html",
    "text": "甲一　新证大副　集装箱船　20000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090469.html",
    "text": "甲一　新证大副　散货船　180000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/qyzp/comp-5090468.html",
    "text": "甲一　新证大副　散货船　180000吨",
    "badgeColor": "#FF0066",
    "badge": "新"
  }
];

export const RECOMMENDED_SEAFARERS: RecommendedItem[] = [
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-743596582.html",
    "text": "明船长　50岁 甲一 船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-132606778.html",
    "text": "谢二副　41岁 丙一 二副",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-342238540.html",
    "text": "尹文考　36岁 丙一 船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-357395206.html",
    "text": "贾大副　38岁 甲一 新证大副",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-756986152.html",
    "text": "油化实机工　35岁 甲一 见习机工",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-772153726.html",
    "text": "王船长　39岁 丙一 船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-56298046.html",
    "text": "张G二副江　41岁 丙一 二副",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-324727564.html",
    "text": "乔大副　32岁 丙一 见习船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-316292044.html",
    "text": "大副　36岁 丙一 大副",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-165917992.html",
    "text": "肖船长　49岁 丙一 船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-102580690.html",
    "text": "孙二管　35岁 其他 二管轮",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-592429882.html",
    "text": "叶大副　40岁 甲一 大副",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-771990106.html",
    "text": "华船长　40岁 甲一 船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-724076716.html",
    "text": "邓大副　35岁 丙一 新证船长",
    "badgeColor": "#FF0066",
    "badge": "新"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-457054330.html",
    "text": "冯大副　34岁 丙一 大副",
    "badgeColor": "#FF0066",
    "badge": "新"
  }
];

export const DOWNLOAD_ITEMS: SidebarLinkItem[] = [
  {
    "href": "https://www.crewcn.com/download/cyzl222.html",
    "title": "海船船员考试大纲2022版",
    "display": "海船船员考试大纲2022版"
  },
  {
    "href": "https://www.crewcn.com/download/cyzl221.html",
    "title": "船舶船员新冠肺炎疫情防控操作指南V9.0",
    "display": "船舶船员新冠肺炎疫情防控操作指..."
  },
  {
    "href": "https://www.crewcn.com/download/cyzl220.html",
    "title": "海员实操评估-轮机第3部分",
    "display": "海员实操评估-轮机第3部分"
  },
  {
    "href": "https://www.crewcn.com/download/cyzl219.html",
    "title": "海员实操评估-轮机第2部分",
    "display": "海员实操评估-轮机第2部分"
  },
  {
    "href": "https://www.crewcn.com/download/cyzl218.html",
    "title": "海员实操评估-轮机第1部分",
    "display": "海员实操评估-轮机第1部分"
  },
  {
    "href": "https://www.crewcn.com/download/cyzl217.html",
    "title": "海船船员实操评估-驾驶",
    "display": "海船船员实操评估-驾驶"
  },
  {
    "href": "https://www.crewcn.com/download/cyzl216.html",
    "title": "海船船员实操评估电子电气员及电子技工第2部分",
    "display": "海船船员实操评估电子电气员及电..."
  },
  {
    "href": "https://www.crewcn.com/download/cyzl215.html",
    "title": "海船船员实操评估电子电气员及电子技工第1部分",
    "display": "海船船员实操评估电子电气员及电..."
  },
  {
    "href": "https://www.crewcn.com/download/cyzl214.html",
    "title": "海船船员实操评估特殊培训合格证",
    "display": "海船船员实操评估特殊培训合格证"
  },
  {
    "href": "https://www.crewcn.com/download/cyzl213.html",
    "title": "海船船员实操评估海员基本安全及专业合格证培训",
    "display": "海船船员实操评估海员基本安全及..."
  }
];

export const FAQ_ITEMS: SidebarLinkItem[] = [
  {
    "href": "https://www.crewcn.com/news.asp?id=26177",
    "title": "三管三副等自由船员求职警示！",
    "display": "三管三副等自由船员求职警示！"
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=26178",
    "title": "海员求职者接到太多电话的解决方法",
    "display": "海员求职者接到太多电话的解决方法"
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=593",
    "title": "海员招聘必看:企业如何达到更好的招聘效果",
    "display": "海员招聘必看:企业如何达到更好..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=490",
    "title": "普通海员招聘企业会员与正式企业会员使用功能会有什么样的区别?",
    "display": "普通海员招聘企业会员与正式企业..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=209",
    "title": "注册企业招聘会员需要多长时间？如果我没有时间注册公司资料，你们能帮忙注",
    "display": "注册企业招聘会员需要多长时间？..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=477",
    "title": "网站里所有注册的船员是船员自己注册的吗?",
    "display": "网站里所有注册的船员是船员自己..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=473",
    "title": "过渡期会员到期后能否重新注册账号?",
    "display": "过渡期会员到期后能否重新注册账..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=472",
    "title": "什么是过渡期会员,如何成为过渡期会员?",
    "display": "什么是过渡期会员,如何成为过渡..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=315",
    "title": "密码11位以上错误无法登入用户必看",
    "display": "密码11位以上错误无法登入用户..."
  },
  {
    "href": "https://www.crewcn.com/news.asp?id=26179",
    "title": "如何确保我的个人资料的保密性？任何人都能查看我全份简历吗？",
    "display": "如何确保我的个人资料的保密性？..."
  }
];

export const LATEST_JOBS: JobRow[] = [
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029652.html",
    "position": "三管轮",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "大连",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5087858.html",
    "position": "高级水手",
    "cert": "甲一",
    "shipType": "散货船",
    "tonnage": "76000吨",
    "route": "东南亚",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xuyikun1984",
    "company": "厦门深蓝宸邦船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-4987536.html",
    "position": "大管轮",
    "cert": "丙二",
    "shipType": "驳船",
    "tonnage": "3000吨",
    "route": "青岛",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029659.html",
    "position": "大管轮",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "江苏",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029648.html",
    "position": "轮机长",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "山东",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-4987530.html",
    "position": "船长",
    "cert": "丙二",
    "shipType": "浮吊船",
    "tonnage": "3000吨",
    "route": "山东",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029662.html",
    "position": "水手",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "山东",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029684.html",
    "position": "三副",
    "cert": "丙一",
    "shipType": "风电安装船",
    "tonnage": "2000.NO值班吨",
    "route": "浙江，可没G",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5087857.html",
    "position": "高级水手",
    "cert": "甲一",
    "shipType": "散货船",
    "tonnage": "80000吨",
    "route": "环球航线",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xuyikun1984",
    "company": "厦门深蓝宸邦船务有限公司",
    "postedAt": "1分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-4978654.html",
    "position": "大副",
    "cert": "丙二",
    "shipType": "大件船",
    "tonnage": "3000吨",
    "route": "上海",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5003000.html",
    "position": "水手",
    "cert": "丙二",
    "shipType": "驳船",
    "tonnage": "2000吨",
    "route": "福建，住家",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029655.html",
    "position": "二管轮",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "上海",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029654.html",
    "position": "三管轮",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "上海",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029651.html",
    "position": "二管轮",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "山东",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029679.html",
    "position": "大副",
    "cert": "丙一",
    "shipType": "风电安装船",
    "tonnage": "2000.NO值班吨",
    "route": "上海",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5029660.html",
    "position": "大管轮",
    "cert": "丙二",
    "shipType": "起重船",
    "tonnage": "2000，NO值班吨",
    "route": "山东",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-4972510.html",
    "position": "大管轮",
    "cert": "丙二",
    "shipType": "拖船",
    "tonnage": "2000吨",
    "route": "上海",
    "companyHref": "https://www.crewcn.com/company.asp?cname=xmhzd888",
    "company": "厦门鸿众达船务有限公司",
    "postedAt": "2分钟前"
  },
  {
    "jobHref": "https://www.crewcn.com/qyzp/comp-5086764.html",
    "position": "新证三副",
    "cert": "甲一",
    "shipType": "散货船",
    "tonnage": "18000吨",
    "route": "远洋不定线",
    "companyHref": "https://www.crewcn.com/company.asp?cname=beihang",
    "company": "大同北航船舶技术服务有限公司",
    "postedAt": "2分钟前"
  }
];

export const LATEST_RESUMES: ResumeRow[] = [
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-280890130.html",
    "name": "桑大管",
    "age": "50",
    "position": "大管轮",
    "cert": "丙二",
    "experience": "二十年以上",
    "shipType": "均可",
    "salary": "面议",
    "hometown": "浙江舟山",
    "updatedAt": "1分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-415663924.html",
    "name": "陈二副G",
    "age": "36",
    "position": "二副",
    "cert": "丙一",
    "experience": "十五年",
    "shipType": "均可",
    "salary": "面议",
    "hometown": "河南周口",
    "updatedAt": "1分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-132606778.html",
    "name": "谢二副",
    "age": "41",
    "position": "二副",
    "cert": "丙一",
    "experience": "十五年",
    "shipType": "油船",
    "salary": "面议",
    "hometown": "福建三明",
    "updatedAt": "5分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-743596582.html",
    "name": "明船长",
    "age": "50",
    "position": "船长",
    "cert": "甲一",
    "experience": "二十年以上",
    "shipType": "均可",
    "salary": "面议",
    "hometown": "天津武清",
    "updatedAt": "9分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-763481866.html",
    "name": "小文",
    "age": "32",
    "position": "见习水手",
    "cert": "甲一",
    "experience": "应届生",
    "shipType": "散货船",
    "salary": "3000",
    "hometown": "广东揭阳",
    "updatedAt": "10分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-764894452.html",
    "name": "姜大厨",
    "age": "42",
    "position": "大厨",
    "cert": "甲一",
    "experience": "无经验",
    "shipType": "均可",
    "salary": "面议",
    "hometown": "山东德州",
    "updatedAt": "11分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-325620202.html",
    "name": "linmi",
    "age": "29",
    "position": "机工",
    "cert": "甲一",
    "experience": "无经验",
    "shipType": "均可",
    "salary": "面议",
    "hometown": "山东威海",
    "updatedAt": "12分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-408880966.html",
    "name": "陈船长",
    "age": "34",
    "position": "新证船长",
    "cert": "丙一",
    "experience": "十年",
    "shipType": "散货船",
    "salary": "面议",
    "hometown": "江苏盐城",
    "updatedAt": "13分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-371797402.html",
    "name": "丁水手",
    "age": "45",
    "position": "新证三副",
    "cert": "甲一",
    "experience": "十二年",
    "shipType": "散货船",
    "salary": "面议",
    "hometown": "山东日照",
    "updatedAt": "13分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-342238540.html",
    "name": "尹文考",
    "age": "36",
    "position": "船长",
    "cert": "丙一",
    "experience": "十年",
    "shipType": "均可",
    "salary": "37000",
    "hometown": "河北石家庄",
    "updatedAt": "14分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-724582120.html",
    "name": "宋大厨",
    "age": "34",
    "position": "大厨",
    "cert": "甲一",
    "experience": "五年",
    "shipType": "油船",
    "salary": "面议",
    "hometown": "湖北襄阳",
    "updatedAt": "16分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-761025748.html",
    "name": "实习机工",
    "age": "31",
    "position": "见习机工",
    "cert": "甲一",
    "experience": "无经验",
    "shipType": "集装箱船",
    "salary": "面议",
    "hometown": "广东中山",
    "updatedAt": "17分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-357395206.html",
    "name": "贾大副",
    "age": "38",
    "position": "新证大副",
    "cert": "甲一",
    "experience": "十七年",
    "shipType": "油船",
    "salary": "面议",
    "hometown": "河南开封",
    "updatedAt": "18分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-573555406.html",
    "name": "郭大电",
    "age": "53",
    "position": "电机员",
    "cert": "甲一",
    "experience": "十年",
    "shipType": "散货船",
    "salary": "面议",
    "hometown": "江苏连云港",
    "updatedAt": "18分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-752272078.html",
    "name": "刘水手",
    "age": "38",
    "position": "水手",
    "cert": "甲一",
    "experience": "十年",
    "shipType": "科考船",
    "salary": "11000",
    "hometown": "福建泉州",
    "updatedAt": "20分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-756986152.html",
    "name": "油化实机工",
    "age": "35",
    "position": "见习机工",
    "cert": "甲一",
    "experience": "无经验",
    "shipType": "油船",
    "salary": "2500",
    "hometown": "河南安阳",
    "updatedAt": "20分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-629793418.html",
    "name": "李水头",
    "age": "45",
    "position": "水手长",
    "cert": "甲一",
    "experience": "十八年",
    "shipType": "散货船",
    "salary": "面议",
    "hometown": "山东济宁",
    "updatedAt": "20分钟前"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/cyqzjl-772153726.html",
    "name": "王船长",
    "age": "39",
    "position": "船长",
    "cert": "丙一",
    "experience": "十八年",
    "shipType": "散货船",
    "salary": "面议",
    "hometown": "安徽合肥",
    "updatedAt": "20分钟前"
  }
];

export const NEWS_PANELS: NewsPanel[] = [
  {
    "heading": "船员资讯",
    "moreHref": "https://www.crewcn.com/news/otype.asp?classid=1",
    "moreTitle": "更多船员资讯",
    "items": [
      {
        "href": "https://www.crewcn.com/news/news813.html",
        "title": "三沙市综合执法支队2026年度补充招聘3名编外船员公..."
      },
      {
        "href": "https://www.crewcn.com/news/news812.html",
        "title": "三沙市船务管理局2026年船员招聘公告（第1号）"
      },
      {
        "href": "https://www.crewcn.com/news/news811.html",
        "title": "2023年三沙市船务管理局船员招聘公告（第一号）"
      },
      {
        "href": "https://www.crewcn.com/news/news810.html",
        "title": "三沙市综合执法支队2023年面向社会公开招聘39名船..."
      },
      {
        "href": "https://www.crewcn.com/news/news809.html",
        "title": "2022年三沙市船务管理局公开招聘船员公告"
      },
      {
        "href": "https://www.crewcn.com/news/news804.html",
        "title": "海南国有船舶公司招聘公告"
      },
      {
        "href": "https://www.crewcn.com/news/news800.html",
        "title": "台州市椒江区海上搜救中心招聘公告"
      },
      {
        "href": "https://www.crewcn.com/news/news799.html",
        "title": "公开招聘55名船员延长招聘报名时间公告（第2号）"
      }
    ]
  },
  {
    "heading": "船员考试",
    "moreHref": "https://www.crewcn.com/news/otype.asp?classid=2",
    "moreTitle": "更多船员考试信息",
    "items": [
      {
        "href": "https://www.crewcn.com/news/news806.html",
        "title": "中华人民共和国海事局关于统筹做好常态化疫情防控期间船..."
      },
      {
        "href": "https://www.crewcn.com/news/news758.html",
        "title": "中华人民共和国海船船员适任考试题型、时长、分值、及格..."
      },
      {
        "href": "https://www.crewcn.com/news/news736.html",
        "title": "船员考试出新规定学历不再有"
      },
      {
        "href": "https://www.crewcn.com/news/news713.html",
        "title": "长江海事局关于开展内河一类船长实际操作考试的通告"
      },
      {
        "href": "https://www.crewcn.com/news/news695.html",
        "title": "关于精通救生艇筏、救助艇单项培训师资培训工作安排的通知"
      },
      {
        "href": "https://www.crewcn.com/news/news694.html",
        "title": "关于开展海船船员特殊培训（A01-A07）师资培训工..."
      },
      {
        "href": "https://www.crewcn.com/news/news693.html",
        "title": "关于客船及滚装客船单项培训师资培训工作安排的通知"
      },
      {
        "href": "https://www.crewcn.com/news/news689.html",
        "title": "深圳海事局2011年第D15110401期丁类海船船..."
      }
    ]
  },
  {
    "heading": "院校动态",
    "moreHref": "https://www.crewcn.com/news/otype.asp?classid=3",
    "moreTitle": "更多院校动态",
    "items": [
      {
        "href": "https://www.crewcn.com/news/news761.html",
        "title": "具备开展海船船员过渡期适任培训资质的单位名单"
      },
      {
        "href": "https://www.crewcn.com/news/news744.html",
        "title": "全国航海院校大全，海员培训学校"
      },
      {
        "href": "https://www.crewcn.com/news/news738.html",
        "title": "建海事院校合作 助推海洋科教基地建设"
      },
      {
        "href": "https://www.crewcn.com/news/news737.html",
        "title": "华中地区将成立国内首个航海院校联合论坛"
      },
      {
        "href": "https://www.crewcn.com/news/news692.html",
        "title": "内河船员培训机构"
      },
      {
        "href": "https://www.crewcn.com/news/news649.html",
        "title": "浙江海事局赴山西招收定向委培海员"
      },
      {
        "href": "https://www.crewcn.com/news/news604.html",
        "title": "2010年大连海事大学继续教育学院烟台站函授招生简章"
      },
      {
        "href": "https://www.crewcn.com/news/news602.html",
        "title": "2010年大连航运职业技术学院招生简章"
      }
    ]
  },
  {
    "heading": "政策法规",
    "moreHref": "https://www.crewcn.com/news/otype.asp?classid=4",
    "moreTitle": "更多政策法规",
    "items": [
      {
        "href": "https://www.crewcn.com/news/news808.html",
        "title": "中华人民共和国海船船员适任考试和发证规则"
      },
      {
        "href": "https://www.crewcn.com/news/news807.html",
        "title": "国标《船员健康检查要求》有新变化"
      },
      {
        "href": "https://www.crewcn.com/news/news805.html",
        "title": "中华人民共和国海上设施工作人员海上交通安全技能培训管..."
      },
      {
        "href": "https://www.crewcn.com/news/news801.html",
        "title": "中华人民共和国海上交通安全法"
      },
      {
        "href": "https://www.crewcn.com/news/news797.html",
        "title": "“20规则”《中华人民共和国海船船员适任考试和发证规..."
      },
      {
        "href": "https://www.crewcn.com/news/news796.html",
        "title": "中华人民共和国海船船员适任考试和发证规则（20规则）"
      },
      {
        "href": "https://www.crewcn.com/news/news795.html",
        "title": "六部门联合发文指导精准做好国际航行船舶船员疫情防控工作"
      },
      {
        "href": "https://www.crewcn.com/news/news794.html",
        "title": "中华人民共和国船员条例部分有修改"
      }
    ]
  }
];

export const FRIEND_LINKS: FriendLink[] = [
  {
    "href": "https://www.crewcn.com/zhaopin/",
    "title": "中国船舶网",
    "label": "中国船舶网"
  },
  {
    "href": "http://www.shipxy.com/",
    "title": "船讯网船位查询",
    "label": "船讯网"
  },
  {
    "href": "https://www.120job.cn/",
    "title": "医疗人才网",
    "label": "医疗人才网"
  },
  {
    "href": "http://www.tzzp.com",
    "title": "台州招聘网",
    "label": "台州人才网"
  },
  {
    "href": "http://hr.bjx.com.cn/",
    "title": "北极星电力英才网",
    "label": "电力招聘网"
  },
  {
    "href": "http://www.job0917.com/",
    "title": "宝鸡人才网",
    "label": "宝鸡人才网"
  },
  {
    "href": "http://www.edrc.cn/",
    "title": "南阳招聘网",
    "label": "南阳人才网"
  },
  {
    "href": "http://www.xyrcw.com.cn/",
    "title": "信阳招聘网",
    "label": "信阳招聘网"
  },
  {
    "href": "https://www.crewcn.com/",
    "title": "中国船员联盟",
    "label": "中国船员联盟"
  },
  {
    "href": "https://www.crewcn.com/",
    "title": "中国船员网",
    "label": "中国船员网"
  },
  {
    "href": "http://www.crewcn.com/",
    "title": "中国船员招聘网",
    "label": "中国船员招聘网"
  },
  {
    "href": "http://www.crewcn.com/",
    "title": "海员招聘",
    "label": "海员招聘网"
  },
  {
    "href": "http://www.pethr.com/",
    "title": "宠物人才网",
    "label": "宠物人才网"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/viphyrencai.asp",
    "title": "海员信息网",
    "label": "海员信息网"
  },
  {
    "href": "https://www.crewcn.com/qiye.asp",
    "title": "国际海员网",
    "label": "国际海员网"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/viphyrencai.asp",
    "title": "海员人才网",
    "label": "海员人才网"
  },
  {
    "href": "http://www.dzwork.net/",
    "title": "达州人才网",
    "label": "达州人才网"
  },
  {
    "href": "https://www.guipin.com/",
    "title": "广西人才网",
    "label": "广西人才网"
  },
  {
    "href": "http://www.sanyajob.com",
    "title": "三亚人才网",
    "label": "三亚人才网"
  },
  {
    "href": "https://www.jrzp.com/",
    "title": "今日招聘网",
    "label": "今日招聘网"
  },
  {
    "href": "http://www.0554zp.com/",
    "title": "淮南人才网",
    "label": "淮南人才网"
  },
  {
    "href": "http://www.shanghairc.com/",
    "title": "上海人才网",
    "label": "上海人才网"
  },
  {
    "href": "https://www.crewcn.com/hyrencai/",
    "title": "海员之家",
    "label": "海员之家"
  },
  {
    "href": "http://www.crewcn.com/",
    "title": "船员招聘网站",
    "label": "船员招聘网"
  },
  {
    "href": "http://www.crewcn.com/",
    "title": "海员招聘网",
    "label": "中国海员招聘网"
  },
  {
    "href": "https://www.crewcn.com/gonggao/",
    "title": "中国海员网",
    "label": "中国海员网"
  },
  {
    "href": "https://www.crewcn.com/zhaopin/vipzhaopin.asp",
    "title": "中国海员信息网",
    "label": "中国海员信息网"
  },
  {
    "href": "https://www.crewcn.com/",
    "title": "海员在线",
    "label": "中国海员在线"
  },
  {
    "href": "https://www.crewcn.com/",
    "title": "航运在线船员招聘网",
    "label": "航运在线船员招聘网"
  }
];
