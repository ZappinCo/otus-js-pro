<script setup>
import ExpenseForm from "./components/ExpenseForm.vue";
import ExpenseSummary from "./components/ExpenseSummary.vue";
import ExpenseList from "./components/ExpenseList.vue";

import { useExpenseData } from "@/composables/useExpenseData";
import { useExpenseSummary } from "./composables/useExpenseSummary.js";

const expenses = useExpenseData();
const summary = useExpenseSummary(()=>expenses.expenses);
</script>

<template>
  <div class="min-h-screen">
    <header class="app-header">
      <div class="app-header-inner">
        <div class="app-logo">💰 Трэкер расходов</div>
        <div class="app-logo">Всего потрачено средств: {{summary.total}}  ₽</div>
      </div>
    </header>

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
  </div>
</template>
