<script setup>
import { CATEGORIES } from "@/config/categories";
import { useExpenseSummary } from "@/composables/useExpenseSummary";

const props = defineProps({
  expenses: { type: Array, required: true },
});

const summary = useExpenseSummary(() => props.expenses);
</script>

<template>
  <div class="card-body">
    <h2 class="card-title">Итого</h2>

    <div class="summary-total">{{ summary.total }} ₽</div>
    <div class="summary-meta">
      <span
        >Расходов: <strong>{{ expenses.length }}</strong></span
      >
      <span
        >Средний: <strong>{{ summary.average }} ₽</strong></span
      >
    </div>

    <div class="mt-5 flex flex-col gap-3">
      <div v-for="c in summary.byCategory" :key="c.key" class="cat-row">
        <span class="text-muted truncate">{{ c.label }}</span>
        <div class="cat-bar">
          <div
            class="cat-bar-fill"
            :class="c.color"
            :style="{ width: (c.value / summary.maxCategory) * 100 + '%' }"
          />
        </div>
        <span class="cat-amount">{{ c.value }}</span>
      </div>

      <div v-if="!expenses.length" class="empty-state">
        Пока нет расходов — добавьте первый 🌱
      </div>
    </div>
  </div>
</template>
