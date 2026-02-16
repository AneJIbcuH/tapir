<script setup lang="ts">
import { LikeIcon } from "@/shared/assets/icons";
import type { ProductType } from "@/shared/types/types";

const { product } = defineProps<{
  product: ProductType;
}>();
</script>

<template>
  <a class="product" href="#">
    <LikeIcon class="product-like" />
    <img :src="product.image" alt="none" class="product-img" />
    <div class="product-body">
      <div class="product-body-price">
        {{ product.price.toLocaleString("ru-RU") }} ₽
      </div>
      <div class="product-body-split">
        {{ Math.ceil(product.price / 2) }} &#215; 2
      </div>
    </div>
    <div class="product-name">{{ product.name }}</div>
  </a>
</template>

<style scoped lang="scss">
.product {
  display: flex;
  flex-direction: column;
  width: 290px;
  height: 256px;
  position: relative;
  justify-self: center;

  &:hover {
    cursor: pointer;
  }

  @media (max-width: 960px) {
    width: 150px;
    height: 172px;
  }

  &-like {
    position: absolute;
    top: 12px;
    right: 12px;
    transition: 0.2s ease-out;

    &:hover {
      cursor: pointer;
      color: tomato;
    }

    @media (max-width: 960px) {
      scale: 0.9;
      top: 5px;
      right: 5px;
    }
  }

  &-img {
    width: 100%;
    height: 180px;
    object-fit: cover;

    @media (max-width: 960px) {
      height: 93px;
    }
  }

  &-body {
    display: flex;
    align-items: center;
    height: 18px;
    margin: 31px 0 5px;
    gap: 10px;
    font-weight: 500;

    @media (max-width: 960px) {
      flex-direction: column;
      align-items: flex-start;
      height: 44px;
      gap: 9px;
      margin: 15px 0 3px;
    }

    &-price {
      display: flex;
      align-items: center;
      font-size: 24px;
      line-height: 140%;

      @media (max-width: 960px) {
        height: 17px;
      }
    }

    &-split {
      display: flex;
      align-items: center;
      padding: 4px;
      font-weight: 500;
      font-size: 14px;
      letter-spacing: -0.05em;
      color: var(--white);
      background: var(--black);

      @media (max-width: 960px) {
        height: 18px;
      }
    }
  }

  &-name {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    @media (max-width: 960px) {
      font-size: 12px;
      line-height: 140%;
    }
  }
}
</style>
