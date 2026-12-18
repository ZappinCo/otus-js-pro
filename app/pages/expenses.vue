<script setup>
import { CATEGORIES } from '~/config/categories';
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <section class="card flex flex-col p-5 gap-2">
        <h2 class="card-title">Категории</h2>
        <NuxtLink to="/expenses" class="app-nav-link">Все расходы</NuxtLink>
        <NuxtLink v-for="(meta, key) in CATEGORIES" :key="key" :to="`/expenses/category/${key}`" class="app-nav-link">
          {{ meta.emoji }} {{ meta.label }}
        </NuxtLink>
      </section>
    </aside>

    <main class="main">
      <NuxtPage />
    </main>
  </div>
</template>