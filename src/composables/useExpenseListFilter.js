import { ref, computed, reactive } from 'vue'

export function useExpenseListFilter(getExpenses) {
  const search = ref('')
  const category = ref('all')

  const filtered = computed(() => {
    const q = search.value.trim().toLowerCase()
    return getExpenses().filter(e => {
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