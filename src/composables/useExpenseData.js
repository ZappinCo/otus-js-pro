import { reactive, ref, watch } from "vue";

const STORAGE_KEY = 'expenses'

export function useExpenseData() {
  const expenses = ref(
    JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  )

  watch(
    expenses,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true, immediate: true }
  )

  function addExpense(payload) {
    expenses.value.unshift({
      id: crypto.randomUUID(),
      ...payload,
    });
  }

  function removeExpense(id) {
    expenses.value = expenses.value.filter(e => e.id !== id)
  }


  return reactive({ expenses, addExpense, removeExpense })
}