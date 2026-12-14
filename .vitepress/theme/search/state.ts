// 目录和页面中的搜索按钮共用同一个弹窗。
import { reactive } from 'vue'

export const searchState = reactive({ open: false })

export function toggleSearch(open?: boolean): void {
  searchState.open = open ?? !searchState.open
}
