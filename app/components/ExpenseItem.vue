<script setup>
import { CATEGORIES } from "@/config/categories";
const props = defineProps({
  expense: { type: Object, required: true },
});
const emit = defineEmits(["remove"]);
</script>
<template>
  <div class="list-main">
    <NuxtLink :to="`/expenses/${expense.id}`" class="list-row">
      <div class="list-row-icon">{{ CATEGORIES[expense.category].emoji }}</div>

      <div class="min-w-16">
        <div class="font-medium  truncate">{{ expense.description }}</div>
        <span class="mt-1" :class="CATEGORIES[expense.category].badge">{{
          CATEGORIES[expense.category].label
        }}</span>
      </div>

      <div class="list-row-amount">{{ expense.money }} ₽</div>
      <div class="list-row-date">{{ expense.date }}</div>

    </NuxtLink>
    <div class="list-row-actions">
      <button class="btn-danger px-2" title="Удалить" @click="emit('remove')">🗑</button>
    </div>
  </div>
</template>
