<script setup lang="ts">
import { VPButton } from 'vitepress/theme'
import { SITE_INFO } from '../config'

// QQ 一键加群链接数据在 theme/config/siteInfo.ts
const QQ_GROUP_URL = SITE_INFO.qqGroup.joinUrl
</script>

<template>
  <VPButton theme="brand" :href="QQ_GROUP_URL" text="一键加入 QQ 群" />
</template>
