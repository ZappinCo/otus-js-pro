<script setup>
import { useExpenseData } from '~/composables/useExpenseData'
import { CATEGORIES } from '~/config/categories'

const route = useRoute()
const expenses = useExpenseData()
const expense = computed(() =>
  expenses.expenses.value.find(e => e.id === route.params.id)
)
</script>

<template>
  <div class="card card-body">
    <h1 class="card-title">Детали расхода</h1>
    <div v-if="expense">
      <p><strong>Описание:</strong> {{ expense.description }}</p>
      <p><strong>Сумма:</strong> {{ expense.money }} ₽</p>
      <p><strong>Категория:</strong> {{ CATEGORIES[expense.category]?.label }}</p>
      <p><strong>Дата:</strong> {{ expense.date }}</p>
    </div>
    <div v-else class="empty-state">Расход не найден</div>
    <NuxtLink to="/" class="btn-primary mt-4 inline-block">← Назад к списку</NuxtLink>
  </div>
</template>