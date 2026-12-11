<script setup>
import { CATEGORIES } from "@/config/categories";
import ExpenseItem from "./ExpenseItem.vue";
import { useExpenseListFilter } from "@/composables/useExpenseListFilter";

const props = defineProps({
  expenses: { type: Array, required: true },
});

const emit = defineEmits(["remove"]);

const filters = useExpenseListFilter(() => props.expenses);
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
        <select v-model="filters.category" class="select">
          <option value="all">Все категории</option>
          <option v-for="(meta, key) in CATEGORIES" :key="key" :value="key">
            {{ meta.emoji }} {{ meta.label }}
          </option>
        </select>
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
        expenses.length
          ? "Ничего не найдено — измените фильтры"
          : "Пока нет расходов — добавьте первый 🌱"
      }}
    </div>
  </div>
</template>
