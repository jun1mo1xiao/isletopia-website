---
title: 梦幻之屿
layout: page
sidebar: false
isHome: true

intro:
  title: 你好，欢迎来到梦幻之屿
  text: |-
    梦幻之屿是一个公益运营的 Minecraft Java 版正版空岛服务器。社区始于 2015 年，空岛世界从 2020 年延续至今。你可以从一棵树开始，搭起第一台刷石机，也可以约上朋友合建村庄、挑战水下生存。按 G 键打开岛屿菜单，选好玩法，就能创建自己的第一座岛。
  image: /images/home-intro.jpg
  link: /about
  linkText: 查看服务器简介

features:
  title: 特色玩法
  items:
    - img: /images/guide-image.png
      title: 经典空岛
      desc: 从一棵树、两桶水和一桶熔岩起步。自己安排扩建和生电进度，也可以跟着空岛挑战熟悉资源获取。
    - img: /images/1789286456151.png
      title: 单方块空岛
      desc: 挖掉脚下的方块，下一个就会出现。随着挖掘进度解锁不同主题和奖励，记得给动物和宝箱留出空间。
    - img: /images/image-2.png
      title: 海底求生
      desc: 从水下的一艘沉船开始，先解决呼吸和落脚点，再想办法排水、获取资源。背包与普通空岛分开。
    - img: /images/1789286482206.png
      title: 困难空岛
      desc: 没有开局物资，要靠李芒果空岛机制打通资源循环。适合喜欢研究生物生成、掉落和自动化的玩家。
  moreText: 查看全部特色玩法
  moreLink: /wiki/新手必看/特色玩法

steps:
  title: 新手入服，只需三步
  cards:
    - title: 准备 Java 版客户端
      text: 用正版账号登录 Minecraft Java 版，选择 26.3。请与多人游戏列表显示的服务器版本保持一致。
    - title: 登录服务器
      text: 打开「多人游戏 → 添加服务器」，填入下方地址，保存后加入。出现提示时请接受必需的全局资源包。
    - title: 创建第一座岛
      text: |-
        按 G → 岛屿菜单 → 创建岛屿。第一次玩推荐「梦幻之屿标准空岛」。遇到问题可以进群求助。
  clients:
    - text: Java 版官方启动器
      href: https://www.minecraft.net/zh-hans/download
    - text: HMCL启动器
      href: https://hmcl.huangyuhui.net/download
    - text: PCL2启动器
      href: https://www.pcl2start.cn/
    - text: Modrinth App
      href: https://modrinth.com/app
    - text: Axolotl 启动器
      href: https://axlmc.org/
  cta: { text: 加入 QQ 群, link: /join-us }
  guide: { text: 入服教程, link: /wiki/新手必看/入服教程 }
---
<!-- 第一屏 -->
<VideoBackground>
  <img src="/logo.png" class="hero-logo" alt="梦幻之屿 logo" />
  <h1 class="hero-title">梦幻之屿空岛服</h1>
  <HeroTagline
    :taglines="[
      '万岛星河 · 筑梦之屿',
      '一树一岛 · 从零建家',
      '扩建岛屿 · 发展科技 · 云上家园',
      '老玩家有伙伴 · 新玩家有归属',
    ]"
    :interval="4000"
    :flip-duration="0.45"
    :stagger="0.05"
  />
  <p class="hero-actions">
    <QrTooltip>
      <VPButton theme="brand" text="加入QQ群" href="/join-us" />
    </QrTooltip>
    <CopyIp />
  </p>
  <SocialLinks />
  <!-- 底部下滑提示：绝对定位在视频区底部，不影响中部内容的垂直居中 -->
  <div class="hero-scroll-hint">
    <span class="hero-scroll-hint__text">向下滑动，了解更多</span>
    <svg
      class="hero-scroll-hint__arrow"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  </div>
</VideoBackground>

<!-- 第二屏 -->
<HomeIntro />

<!-- 第三屏 -->
<HomeFeatures />

<!-- 第四屏 -->
<HomeSteps />

<!-- 第五屏 -->
<ReviewWall />
