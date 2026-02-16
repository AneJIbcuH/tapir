<script setup lang="ts">
import { MenuIcon } from "@/shared/assets/icons";
</script>

<template>
  <header class="header">
    <div class="header-logo"></div>
    <div class="header-menu">
      <a href="#">Мужчинам</a>
      <a href="#">Женщинам</a>
      <a href="#">Каталог</a>
      <a href="#">Доставка</a>
      <a href="#">Блог</a>
      <a href="#">О нас</a>
    </div>
    <div class="header-mobile">
      <MenuIcon />
    </div>
  </header>
</template>

<style scoped lang="scss">
.header {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px 60px;

  @media (max-width: 960px) {
    justify-content: space-between;
    padding: 10px 20px;
  }

  &-logo {
    width: 42px;
    height: 42px;
    background: var(--red);
    position: absolute;
    left: 60px;
    top: 19px;

    @media (max-width: 960px) {
      width: 28px;
      height: 28px;
      position: initial;
    }
  }

  &-menu {
    display: flex;
    gap: 40px;
    padding: 10px 24px;
    background: var(--grey);
    font-size: 14px;
    line-height: 143%;

    @media (max-width: 960px) {
      display: none;
    }
  }

  &-mobile {
    display: none;
    width: 40px;
    height: 40px;
    background: var(--grey);

    @media (max-width: 960px) {
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        cursor: pointer;
      }
    }
  }
}
</style>
