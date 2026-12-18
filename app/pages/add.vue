<script setup>
import { useExpenseData } from '~/composables/useExpenseData'

const expenses = await useExpenseData()

async function handleSubmit(payload) {
  await expenses.addExpense(payload)
  await navigateTo('/')
}
</script>

<template>
  <div class="app-shell-no-grid">
    <section class="card">
      <ExpenseForm @submit="handleSubmit" />
    </section>
  </div>
</template>