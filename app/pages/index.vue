<!-- pages/index.vue -->
<script setup>
import { useExpenseData } from '~/composables/useExpenseData'
import { useExpenseSummary } from '~/composables/useExpenseSummary'

const expenses = useExpenseData()
const summary = useExpenseSummary(() => expenses.expenses.value)
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <section class="card">
        <ExpenseForm @submit="expenses.addExpense" />
      </section>
      <section class="card">
        <ExpenseSummary :expenses="expenses.expenses" />
      </section>
    </aside>

    <main class="main">
      <section class="card">
        <ExpenseList :expenses="expenses.expenses" @remove="expenses.removeExpense" />
      </section>
    </main>
  </div>
</template>