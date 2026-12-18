<script setup>
import { useExpenseData } from '~/composables/useExpenseData'
import { CATEGORIES } from '~/config/categories'

const route = useRoute()
const expenses = await useExpenseData()
const filtered = computed(() =>
  expenses.expenses.value.filter(e => e.category === route.params.category)
)
</script>

<template>
  <section class="card">
    <h2 class="card-title pt-5 pl-5">
      {{ CATEGORIES[route.params.category]?.label ?? 'Неизвестная категория' }}
    </h2>
    <ExpenseList :expenses="filtered" @remove="expenses.removeExpense" />
  </section>
</template>