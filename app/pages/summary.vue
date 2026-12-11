<script setup>
import { useExpenseData } from '~/composables/useExpenseData'
const expenses = useExpenseData()
</script>


<template>
  <div class="app-shell-no-grid">
    <section class="card">
      <ExpenseSummary  :expenses="expenses.expenses"/>
    </section>
  </div>
</template>