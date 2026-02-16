<script setup lang="ts">
import { VButton } from "@/shared/ui";

const router = useRouter();
</script>

<template>
  <div class="home-page">
    <div class="home-page-title">Тестовое задание</div>
    <VButton @click="router.push('/catalog')">В каталог</VButton>
  </div>
</template>

<style scoped lang="scss">
.home-page {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 40px;
  padding: 60px;

  @media (max-width: 960px) {
    padding: 20px;
  }

  &-title {
    font-weight: 500;
    font-size: 64px;
    line-height: 110%;
    text-transform: uppercase;

    @media (max-width: 960px) {
      max-width: 220px;
      font-size: 26px;
      line-height: 110%;
    }
  }
}
</style>
