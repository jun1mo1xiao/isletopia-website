<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
// 构建时内联当前 vitepress 版本号
import { version as vitepressVersion } from 'vitepress/package.json'
import { useRoute, withBase } from 'vitepress'
import { VPLink } from 'vitepress/theme'
import { LINKS, SITE_INFO } from '../config'

// —— 站点文案与数据（theme/config/）——
const SLOGAN = SITE_INFO.slogan
const communityStart = new Date(SITE_INFO.communityStartDate).toLocaleDateString('zh-CN', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: 'long', day: 'numeric'
})
const copyrightYear = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Shanghai', year: 'numeric'
}).format(new Date())

// 不蒜子在加载模块时就会发起首个统计请求，等页脚挂载后再加载。
const route = useRoute()
let counter: { fetch: () => void } | undefined
onMounted(async () => {
  try {
    // @ts-ignore -- 该包无类型声明
    counter = (await import('busuanzi.pure.js')).default
  } catch {
    // 统计不可用时保持计数隐藏。
  }
})
watch(() => route.path, () => counter?.fetch(), { flush: 'post' })

// 相关链接内容在 theme/config/links.ts 的 related，此处只做视图切分：均分两列，各自独立成列
const mid = Math.ceil(LINKS.related.length / 2)
const linkColumns = [LINKS.related.slice(0, mid), LINKS.related.slice(mid)]

// —— 固定层让位：页脚上滑进入视口时，把自身可见高度写入 CSS 变量 ——
// VPSidebar 与 VPDoc 的 aside-container 都是 fixed 全高常驻，页脚上滑会盖住
// 菜单末尾的选项。两个固定层消费 --vp-footer-visible 收缩自身底边，使菜单
// 底边始终贴在页脚上缘（见 style.css「固定层让位」一节）。rAF 节流滚动监听。
const footerEl = ref<HTMLElement | null>(null)
let footerRaf = 0
let prevFooterVisible = 0
let sidebarEl: Element | null = null
const syncFooterVisible = () => {
  footerRaf = 0
  if (!footerEl.value || typeof window === 'undefined') return
  const visible = Math.max(0, window.innerHeight - footerEl.value.getBoundingClientRect().top)
  const delta = visible - prevFooterVisible
  prevFooterVisible = visible
  document.documentElement.style.setProperty('--vp-footer-visible', `${visible}px`)
  // sidebar 内容随动：盒子每收缩/扩张多少，内部滚动就同步推进/回退多少，
  // 菜单末尾选项贴着页脚上缘一起移动，否则收缩后末尾选项会被页脚藏住、
  // 需要手动滚 sidebar 内部滚动条才能看到（桌面端；移动端抽屉不参与）
  if (delta !== 0 && window.matchMedia('(min-width: 60rem)').matches) {
    sidebarEl ??= document.querySelector('.VPSidebar')
    if (sidebarEl) {
      const max = sidebarEl.scrollHeight - sidebarEl.clientHeight
      if (max > 0) {
        sidebarEl.scrollTop = Math.min(max, Math.max(0, sidebarEl.scrollTop + delta))
      }
    }
  }
}
const queueFooterSync = () => {
  if (!footerRaf) footerRaf = requestAnimationFrame(syncFooterVisible)
}
onMounted(() => {
  syncFooterVisible()
  window.addEventListener('scroll', queueFooterSync, { passive: true })
  window.addEventListener('resize', queueFooterSync)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', queueFooterSync)
  window.removeEventListener('resize', queueFooterSync)
  if (footerRaf) cancelAnimationFrame(footerRaf)
})
</script>

<template>
  <footer ref="footerEl" class="site-footer">
    <div class="site-footer__top">
      <!-- 左：LOGO + 标题 + 标语 -->
      <div class="site-footer__brand">
        <img :src="withBase(SITE_INFO.logo)" class="site-footer__logo" :alt="`${SITE_INFO.name} LOGO`" />
        <p class="site-footer__title">{{ SITE_INFO.name }}</p>
        <p v-if="SLOGAN" class="site-footer__slogan">{{ SLOGAN }}</p>
      </div>

      <!-- 中：相关链接（两列各自独立列表，顶部对齐） -->
      <nav class="site-footer__links" aria-label="相关链接">
        <p class="site-footer__links-title">相关链接</p>
        <div class="site-footer__links-cols">
          <ul v-for="col in linkColumns" :key="col[0].href">
            <li v-for="link in col" :key="link.href">
              <a :href="link.href" target="_blank" rel="noopener noreferrer">{{ link.text }}</a>
            </li>
          </ul>
        </div>
      </nav>

      <!-- 右：预留位置，将来放有趣的插入图/动图 -->
      <div class="site-footer__aside" aria-hidden="true"></div>
    </div>

    <!-- 底部 -->
    <div class="site-footer__bottom">
      <p class="site-footer__line">
        社区创立于 {{ communityStart }}，空岛世界始于 2020 年 5 月
        <span id="busuanzi_container_site_pv" style="display: none">
          <span class="site-footer__divider">|</span>
          网站累计浏览 <span id="busuanzi_value_site_pv"></span> 次
        </span>
        <span id="busuanzi_container_site_uv" style="display: none">
          <span class="site-footer__divider">|</span>
          网站访客数 <span id="busuanzi_value_site_uv"></span>
        </span>
      </p>
      <p class="site-footer__line">
        © {{ copyrightYear }} {{ SITE_INFO.copyrightHolder }}
        <span class="site-footer__divider">|</span>
        Not an official Minecraft website. We are not associated with Mojang or Microsoft.
      </p>
      <p class="site-footer__line">
        <VPLink :href="LINKS.legalPages.disclaimer">免责声明</VPLink>
        <span class="site-footer__divider">|</span>
        <VPLink :href="LINKS.legalPages.copyright">版权声明</VPLink>
        <span class="site-footer__divider">|</span>
        <VPLink :href="LINKS.legalPages.cookiePolicy">Cookie 政策</VPLink>
        <span class="site-footer__divider">|</span>
        <VPLink :href="LINKS.legalPages.privacyPolicy">隐私政策</VPLink>
      </p>
      <p class="site-footer__version">VitePress v{{ vitepressVersion }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  z-index: var(--vp-z-index-footer);
  border-top: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg);
  padding: 2.5rem 1.5rem 1.5rem;
}

@media (min-width: 48rem) {
  .site-footer {
    padding: 2.5rem 2rem 1.5rem;
  }
}

.site-footer__top {
  max-width: var(--vp-layout-max-width);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 60rem) {
  .site-footer__top {
    /* 左中右按 2:4:2 划分 */
    grid-template-columns: 2fr 4fr 2fr;
    align-items: start;
  }
}

/* 左：品牌区 */
.site-footer__brand {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.site-footer__logo {
  width: 4.5rem;
  height: 4.5rem;
  object-fit: contain;
}

.site-footer__title {
  /* 字体与首页主标题 / 导航栏站点标题一致 */
  font-family: 'HeroTitle', -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 1.125rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
}

.site-footer__slogan {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}

/* 中：相关链接 */
.site-footer__links-title {
  margin-bottom: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.site-footer__links-cols {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.375rem 1.5rem;
  align-items: start;
}

@media (min-width: 60rem) {
  /* 两列各自独立列表，高度互不影响，顶部对齐 */
  .site-footer__links-cols {
    grid-template-columns: 1fr 1fr;
  }
}

.site-footer__links ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
}

.site-footer__links a {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
  transition: color 0.25s;
}

.site-footer__links a:hover {
  color: var(--vp-c-text-1);
}

/* 右：预留位，桌面端撑出高度让三列平衡 */
@media (min-width: 60rem) {
  .site-footer__aside {
    min-height: 6rem;
  }
}

/* 底部 */
.site-footer__bottom {
  max-width: var(--vp-layout-max-width);
  margin: 2rem auto 0;
  padding-top: 1.25rem;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}

.site-footer__line {
  font-size: 0.8125rem;
  line-height: 1.7142857;
  color: var(--vp-c-text-3);
}

.site-footer__divider {
  margin: 0 0.5rem;
}

.site-footer__version {
  margin-top: 0.5rem;
  font-size: 0.75rem;
  color: var(--vp-c-text-3);
}

.site-footer__bottom a {
  color: var(--vp-c-text-3);
  text-decoration-line: underline;
  text-underline-offset: 0.125rem;
  transition: color 0.25s;
}

.site-footer__bottom a:hover {
  color: var(--vp-c-text-1);
}
</style>
