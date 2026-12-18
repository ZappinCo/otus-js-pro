export async function useExpenseData() {
  const { data: expenses, error, refresh } = await useAsyncData(
    'expenses',
    () => $fetch('/api/expenses'),
    { default: () => [] }
  )

  async function addExpense(payload) {
    const created = await $fetch('/api/expenses', {
      method: 'POST',
      body: payload,
    })
    expenses.value = [created, ...(expenses.value ?? [])]
  }

  async function removeExpense(id) {
    await $fetch(`/api/expenses/${id}`, { method: 'DELETE' })
    expenses.value = (expenses.value ?? []).filter(e => e.id !== id)
  }

  return { expenses, addExpense, removeExpense, error, refresh }
}