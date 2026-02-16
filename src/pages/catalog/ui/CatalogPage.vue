<script setup lang="ts">
import { Product } from "@/entites";
import type { ProductType, ProductsResp } from "@/shared/types/types";
import { VButton } from "@/shared/ui";

const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const page = ref(1);
const limit = ref(10);
const allProducts = ref<ProductType[]>([]);
const { data, pending, error, refresh } = await useFetch<ProductsResp>(
  () => `${apiBase}/products?page=${page.value}&limit=${limit.value}`,
  {
    watch: [page],
  },
);

watch(
  data,
  () => {
    if (data.value) {
      if (page.value === 1) {
        allProducts.value = data.value.products;
      } else {
        allProducts.value = [...allProducts.value, ...data.value.products];
      }
    }
  },
  { immediate: true },
);

const isNextPage = computed(() => {
  if (data.value) return page.value < data.value.totalPages;
  return false;
});

function loadMore() {
  if (!pending.value && isNextPage.value) {
    page.value++;
  }
}

function retry() {
  refresh();
}
</script>

<template>
  <div class="catalog-page">
    <div class="catalog-page-title">Каталог</div>
    <TransitionGroup
      v-if="allProducts.length"
      tag="div"
      name="list"
      class="catalog-page-products"
      appear
    >
      <Product
        v-for="product in allProducts"
        :product="product"
        :key="product.id"
      />
    </TransitionGroup>
    <VButton
      v-if="isNextPage && !pending && !error"
      @click="loadMore"
      variant="outline"
    >
      Показать еще
    </VButton>
    <div v-if="pending" class="catalog-page-loading">Загрузка...</div>
    <div v-if="error" class="catalog-page-error">
      Произошла ошибка, попробуйте позже
      <VButton @click="retry" variant="outline">Повторить</VButton>
    </div>
  </div>
</template>

<style scoped lang="scss">
.catalog-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  gap: 110px;
  padding: 100px 60px;

  @media (max-width: 960px) {
    padding: 20px 20px 40px;
    gap: 40px;
  }

  &-title {
    font-weight: 500;
    font-size: 42px;
    line-height: 110%;
    text-transform: uppercase;

    @media (max-width: 960px) {
      font-size: 24px;
    }
  }

  &-products {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    justify-content: space-between;
    width: 100%;
    row-gap: 40px;
    padding: 0 20px;
    position: relative;

    @media (max-width: 1350px) {
      grid-template-columns: repeat(3, 1fr);
    }
    @media (max-width: 1100px) {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      padding: 0;
    }
    @media (max-width: 960px) {
      grid-template-columns: repeat(3, 1fr);
      width: auto;
    }
    @media (max-width: 640px) {
      grid-template-columns: repeat(2, 1fr);
    }
  }

  &-loading {
    font-size: 14px;
    line-height: 143%;
  }

  &-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
}
</style>
