<!-- layouts/default.vue -->
<script setup>
import { useExpenseData } from '~/composables/useExpenseData'
import { useExpenseSummary } from '~/composables/useExpenseSummary'
import { CATEGORIES } from '~/config/categories'

const expenses = useExpenseData()
const summary = useExpenseSummary(() => expenses.expenses.value)

const { data: initialExpenses } = await useAsyncData('expenses', () =>
  $fetch('/api/expenses')
)

if (initialExpenses.value && expenses.expenses.value.length === 0) {
  expenses.expenses.value = initialExpenses.value
}
</script>

<template>
  <div class="min-h-screen">
    <header class="app-header">
      <div class="app-header-inner">
        <NuxtLink to="/" class="app-logo">💰 Трэкер расходов</NuxtLink>

        <nav class="app-nav">
          <NuxtLink to="/" class="app-nav-link">Главная</NuxtLink>
          <NuxtLink to="/expenses" class="app-nav-link">Все расходы</NuxtLink>
          <NuxtLink to="/add" class="app-nav-link"> Добавить расход </NuxtLink>
          <NuxtLink to="/summary" class="app-nav-link"> Статистика </NuxtLink>
        </nav>

        <div class="app-logo">Всего: {{ summary.total }} ₽</div>
      </div>
    </header>

    <slot />
  </div>
</template>