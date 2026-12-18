<script setup>
import { useExpenseData } from '~/composables/useExpenseData'
const expenses = await useExpenseData()
</script>

<template>
  <section class="card">
    <ExpenseList :expenses="expenses.expenses" @remove="expenses.removeExpense" />
  </section>
</template>