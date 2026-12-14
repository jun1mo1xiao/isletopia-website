---
title: 梦幻之屿
description: 梦幻之屿是 Minecraft Java 版正版公益空岛服。来挑一座岛和朋友一起建家，查阅入服教程、玩法攻略、合成表和社区活动。
layout: page
sidebar: false
isHome: true

intro:
  title: 你好，欢迎来到梦幻之屿
  text: |-
    梦幻之屿是一个公益运营的 Minecraft Java 版正版空岛服务器。社区始于 2015 年，空岛世界从 2020 年延续至今。你可以从一棵树开始，搭起第一台刷石机，也可以约上朋友合建村庄、挑战水下生存。按 G 键，在「岛屿菜单」里选择「创建岛屿」，就能挑选第一座岛的玩法。
  image: /images/home-intro.jpg
  link: /about
  linkText: 查看服务器简介

features:
  title: 特色玩法
  items:
    - img: /images/features/oak_sapling.png
      title: 经典空岛
      link: /wiki/空岛类型/经典空岛
      desc: 从一棵树、两桶水和一桶熔岩起步。自己设计刷石机和农场，也可以跟着空岛挑战熟悉资源获取。
    - img: /images/features/iron_pickaxe.png
      title: 单方块空岛
      link: /wiki/空岛类型/单方块空岛
      desc: 挖掉脚下的方块，下一个就会出现。随着挖掘进度解锁不同主题和奖励，记得给动物和宝箱留出空间。
    - img: /images/features/wheat.png
      title: 四季空岛
      link: /wiki/空岛类型/四季空岛
      desc: 和朋友从一块麦田开始，按季种菜、钓鱼、下厨、布置村庄。完成岛上的委托，一起收集四面季节旗。
    - img: /images/features/nautilus_shell.png
      title: 海底求生
      link: /wiki/空岛类型/海底求生
      desc: 从水下的一艘沉船开始，先解决呼吸和落脚点。用补给箱里的 8 块海绵排水，为第一棵树腾出地方。
    - img: /images/features/diamond.png
      title: 困难空岛
      link: /wiki/空岛类型/困难空岛
      desc: 没有开局物资，从树和泥土开始，用李芒果机制获取材料。试着用铁砧炼出钻石，完成 50 个专家挑战。
    - img: /images/features/egg.png
      title: 鸡因空岛
      link: /wiki/岛屿特性/基因鸡
      desc: 由管理员创建。先在 8×8 的正方形草地上围好鸡舍，再用四只种鸡试配，和岛员一起收集 64 条资源品系。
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
    - text: HMCL 启动器
      href: https://hmcl.huangyuhui.net/download
    - text: PCL 启动器
      href: https://meloong.com/pcl
    - text: Modrinth App
      href: https://modrinth.com/app
    - text: Axolotl 启动器
      href: https://axlmc.org/
  cta: { text: 加入 QQ 群, link: /join-us }
  guide: { text: 入服教程, link: /wiki/新手必看/入服教程 }
---
<script setup>
import { withBase } from 'vitepress'
import { SITE_INFO } from './.vitepress/theme/config'
</script>

<!-- 第一屏 -->
<VideoBackground>
  <img :src="withBase(SITE_INFO.logo)" class="hero-logo" alt="梦幻之屿 logo" />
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
      <VPButton theme="brand" text="加入 QQ 群" href="/join-us" />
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
