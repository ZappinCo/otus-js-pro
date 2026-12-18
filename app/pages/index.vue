<script setup>
import { useExpenseData } from '~/composables/useExpenseData'

const expenses = await useExpenseData()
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