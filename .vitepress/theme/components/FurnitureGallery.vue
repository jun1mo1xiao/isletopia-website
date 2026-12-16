<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'

const woods = {
  oak: '橡木', spruce: '云杉木', birch: '白桦木', jungle: '丛林木',
  acacia: '金合欢木', dark_oak: '深色橡木', mangrove: '红树木', cherry: '樱花木',
  pale_oak: '苍白橡木', bamboo: '竹', crimson: '绯红木', warped: '诡异木'
}
const colors = {
  white: '白色', orange: '橙色', magenta: '品红色', light_blue: '淡蓝色',
  yellow: '黄色', lime: '黄绿色', pink: '粉红色', gray: '灰色',
  light_gray: '淡灰色', cyan: '青色', purple: '紫色', blue: '蓝色',
  brown: '棕色', green: '绿色', red: '红色', black: '黑色'
}

const wood = ref<keyof typeof woods>('oak')
const color = ref<keyof typeof colors>('white')

// 每张预览图从左到右按下列顺序等宽排列。
const sets = computed(() => [
  { id: wood.value, title: woods[wood.value], items: ['靠背椅', '餐桌', '长凳', '玻璃茶几', '抽屉柜', '料理台', '搁架'] },
  { id: color.value, title: colors[color.value], items: ['扶手沙发', '台灯', '烛灯'] },
  { id: 'classic', title: '经典', items: ['木椅', '长椅', '沙发'] }
])
</script>

<template>
  <div class="furniture">
    <div class="choices">
      <label>木材
        <select v-model="wood">
          <option v-for="(name, id) in woods" :key="id" :value="id">{{ name }}</option>
        </select>
      </label>
      <label>颜色
        <select v-model="color">
          <option v-for="(name, id) in colors" :key="id" :value="id">{{ name }}</option>
        </select>
      </label>
    </div>
    <div class="samples" aria-live="polite">
      <div v-for="set in sets" :key="set.id" class="set">
        <strong>{{ set.title }}系列</strong>
        <div class="items">
          <div v-for="(item, i) in set.items" :key="item" class="item">
            <img
              :src="withBase('/images/guides/furniture/' + set.id + '.png')"
              :style="{ objectPosition: (100 * i / (set.items.length - 1)) + '% center' }"
              :alt="set.title + item"
              width="80" height="80"
            />
            {{ item }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.furniture {
  margin: 16px 0;
  padding: 16px;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  font-size: 14px;
}
.choices, .samples, .items {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.choices label {
  flex: 1 1 110px;
}
.choices select {
  display: block;
  width: 100%;
  padding: 6px 10px;
  margin-top: 4px;
  appearance: auto;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  cursor: pointer;
}
.samples {
  margin-top: 16px;
}
.set {
  flex: 1 1 230px;
}
.set:first-child {
  flex-basis: 100%;
}
.items {
  gap: 6px;
  justify-content: center;
  margin-top: 6px;
}
.item {
  flex: 1 0 60px;
  max-width: 96px;
  text-align: center;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.item img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  margin: 0 auto 4px;
}
</style>
