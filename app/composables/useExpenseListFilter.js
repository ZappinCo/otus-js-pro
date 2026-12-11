import { ref, computed, reactive, unref } from 'vue'

export function useExpenseListFilter(getExpenses) {
  const search = ref('')
  const category = ref('all')

  const filtered = computed(() => {
    const list = unref(getExpenses()) ?? []
    const q = search.value.trim().toLowerCase()
    return list.filter(e => {
      const okCategory = category.value === 'all' || e.category === category.value
      const okSearch = !q || e.description.toLowerCase().includes(q)
      return okCategory && okSearch
    })
  })

  function reset() {
    search.value = ''
    category.value = 'all'
  }

  return reactive({ search, category, filtered, reset })
}