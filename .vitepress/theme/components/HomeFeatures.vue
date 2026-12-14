<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { VPLink } from 'vitepress/theme'

interface FeatureItem {
  img: string
  link: string
  title: string
  desc: string
}

interface FeaturesConfig {
  title: string
  items: FeatureItem[]
  moreText: string
  moreLink: string
}

// 内容唯一来源为 index.md frontmatter；缺 features 或无卡片时本屏整体不渲染
const { frontmatter } = useData()
const cfg = computed<FeaturesConfig | null>(() => frontmatter.value.features ?? null)
const items = computed<FeatureItem[]>(() => cfg.value?.items ?? [])
</script>

<template>
  <section v-if="items.length" class="home-features">
    <div class="home-features__inner">
      <h2 class="home-features__title">{{ cfg!.title }}</h2>

      <div class="home-features__grid">
        <VPLink v-for="f in items" :key="f.title" :href="f.link" class="home-features__card">
          <img
            :src="withBase(f.img)"
            alt=""
            class="home-features__image"
            loading="lazy"
          />
          <h3 class="home-features__card-title">{{ f.title }}</h3>
          <p class="home-features__card-desc">{{ f.desc }}</p>
        </VPLink>
      </div>

      <p class="home-features__more">
        <VPLink class="home-features__link" :href="cfg!.moreLink">
          {{ cfg!.moreText }}
          <span aria-hidden="true">→</span>
        </VPLink>
      </p>
    </div>
  </section>
</template>

<style scoped>
.home-features {
  padding: 4rem 1.5rem 5rem;
  background-color: var(--vp-c-bg-soft);
}

@media (min-width: 48rem) {
  .home-features {
    padding: 5rem 6rem 6rem;
  }
}

.home-features__inner {
  max-width: var(--vp-layout-max-width);
  margin: 0 auto;
}

.home-features__title {
  margin: 0 0 2rem;
  font-size: 1.75rem;
  font-weight: 700;
  text-align: center;
  color: var(--vp-c-text-1);
}

.home-features__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

@media (min-width: 48rem) {
  .home-features__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 72rem) {
  .home-features__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.home-features__card {
  display: block;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
}

.home-features__card:hover,
.home-features__card:focus-visible {
  border-color: var(--vp-c-brand-1);
}

.home-features__card:hover .home-features__card-title,
.home-features__card:focus-visible .home-features__card-title {
  color: var(--vp-c-brand-1);
}

.home-features__image {
  display: block;
  width: 64px;
  height: 64px;
  margin: 0 auto;
  object-fit: contain;
  image-rendering: pixelated;
}

.home-features__card-title {
  margin: 1rem 0 0.5rem;
  font-size: 1.25rem;
  font-weight: 600;
  text-align: center;
  color: var(--vp-c-text-1);
}

.home-features__card-desc {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.75;
  color: var(--vp-c-text-2);
}

.home-features__more {
  margin: 2rem 0 0;
}

.home-features__link {
  display: inline-block;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  transition: color 0.25s;
}

.home-features__link:hover {
  color: var(--vp-c-brand-2);
}
</style>
