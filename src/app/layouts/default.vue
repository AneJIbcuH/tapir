<script setup lang="ts">
import { Header, Footer } from "@/widgets";
</script>

<template>
  <div class="layout">
    <main class="main">
      <Header />
      <div class="main-page">
        <slot />
      </div>
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.layout {
  display: flex;
  flex-direction: column;
}

.main {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &-page {
    flex: 1;
    display: flex;
  }
}
</style>
