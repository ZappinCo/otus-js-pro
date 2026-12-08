<script setup>
import { useExpenseForm } from "@/composables/useExpenseForm";
import { CATEGORIES } from "@/config/categories";

const emit = defineEmits(["submit"]);
const formData = useExpenseForm((payload) => {
  emit("submit", payload);
});
</script>
<template>
  <div class="card-body">
    <h2 class="card-title">Добавить расход</h2>

    <form class="flex flex-col gap-4" @submit.prevent="formData.handleSubmit">
      <p v-if="formData.error" class="form-error">
        {{ formData.error }}
      </p>
      <div class="field">
        <label class="field-label">Сумма <span class="field-required">*</span></label>
        <input v-model="formData.money" type="number" min="0" placeholder="0.00" class="input" />
      </div>

      <div class="field">
        <label class="field-label">Категория <span class="field-required">*</span></label>
        <select class="select" v-model="formData.category">
          <option value="" disabled>Выберите категорию </option>
          <option v-for="(meta, key) in CATEGORIES" :key="key" :value="key">
            {{ meta.emoji }} {{ meta.label }}
          </option>
        </select>
      </div>

      <div class="field">
        <label class="field-label">Описание <span class="field-required">*</span></label>
        <input type="text" v-model="formData.description" placeholder="Обед в кафе" class="input" />
      </div>

      <div class="field">
        <label class="field-label">Дата <span class="field-required">*</span></label>
        <input type="date" v-model="formData.date" class="input" />
      </div>

      <button type="submit" class="btn-primary btn-block" :disabled="formData.hasError">Добавить расход</button>
    </form>
  </div>
</template>
