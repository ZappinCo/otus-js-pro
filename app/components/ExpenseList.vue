<script setup>
import ExpenseItem from "./ExpenseItem.vue";
import { useExpenseListFilter } from "@/composables/useExpenseListFilter";

const props = defineProps({
  expenses: { type: [Array,Object], required: true },
});

const emit = defineEmits(["remove"]);
const expensesList = computed(() => unref(props.expenses) ?? []);
const filters = useExpenseListFilter(() => expensesList.value);
</script>

<template>
  <div>
    <section class="p-4">
      <div class="filters-grid">
        <input
          v-model="filters.search"
          type="text"
          placeholder="🔍 Поиск по описанию…"
          class="input"
        />
        <button class="btn-ghost" @click="filters.reset">Сбросить</button>
      </div>
    </section>

    <div class="list-header">
      <h2 class="text-lg font-semibold">Расходы</h2>
      <span class="text-sm text-muted">Найдено: {{ filters.filtered.length }}</span>
    </div>

    <ExpenseItem
      v-for="expense in filters.filtered"
      :key="expense.id"
      :expense="expense"
      @remove="emit('remove', expense.id)"
    />

    <div v-if="!filters.filtered.length" class="empty-state">
      {{
        expensesList.length
          ? "Ничего не найдено — измените фильтры"
          : "Пока нет расходов — добавьте первый 🌱"
      }}
    </div>
  </div>
</template>
