// 站点基本信息（唯一数据源）。
// 消费方：config.mts（title/description/lang/logo/favicon）、CopyIp、QqJoinButton、
// QrTooltip、SiteFooter 等。改站点名、服务器 IP、QQ 群入口只动这里。

export const SITE_INFO = {
  /** 站点名称（navbar 标题、页脚品牌区等） */
  name: '梦幻之屿',
  /** 与首页一致的社区标语 */
  slogan: '万岛星河 · 筑梦之屿',
  /** 站点描述（SEO 默认描述） */
  description: '梦幻之屿 Minecraft Java 版公益空岛服务器。查看入服地址、建岛教程、玩法攻略、合成配方与活动。',
  lang: 'zh-CN',
  /** 导航栏 logo 与页脚 logo */
  logo: '/logo.png',
  favicon: '/favicon.png',
  /** 服务器 IP（首页 CopyIp 展示与复制） */
  serverIp: 'play.molean.com',
  /** QQ 群入口：一键加群链接 + 二维码图片（public 下路径） */
  qqGroup: {
    joinUrl: 'https://qm.qq.com/q/Ps0olZKRMe',
    qrImage: '/images/QQ-QR.png'
  },
  /** 社区创立日期，空岛世界从 2020 年 5 月开始 */
  communityStartDate: '2015-07-11',
  /** 版权主体 */
  copyrightHolder: '梦幻之屿'
} as const
