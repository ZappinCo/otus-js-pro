import { computed, reactive, unref } from 'vue'
import { CATEGORIES } from '~/config/categories'

export function useExpenseSummary(source) {
  const getExpenses = () => {
    const raw = typeof source === 'function' ? source() : source
    return unref(raw) ?? []
  }

  const total = computed(() =>
    getExpenses().reduce((s, e) => s + Number(e.money), 0)
  )

  const average = computed(() => {
    const list = getExpenses()
    return list.length ? Math.round(total.value / list.length) : 0
  })

  const byCategory = computed(() => {
    const sums = {}
    for (const e of getExpenses()) {
      sums[e.category] = (sums[e.category] || 0) + Number(e.money)
    }
    return Object.entries(sums)
      .map(([key, value]) => ({ key, value, ...(CATEGORIES[key] ?? CATEGORIES.other) }))
      .sort((a, b) => b.value - a.value)
  })

  const maxCategory = computed(() =>
    Math.max(1, ...byCategory.value.map(c => c.value))
  )

  return reactive({ total, average, byCategory, maxCategory })
}