<script setup lang="ts"></script>

<template>
  <footer class="footer">
    <div class="footer-group">
      <div class="footer-group-name">Каталог</div>
      <a href="#">Все бренды</a>
      <a href="#">Nike</a>
      <a href="#">Adidas</a>
      <a href="#">Puma</a>
      <a href="#">New Balance</a>
    </div>
    <div class="footer-group">
      <div class="footer-group-name">Помощь</div>
      <a href="#">Доставка</a>
      <a href="#">Заказ и оплата</a>
      <a href="#">Обмен и возврат</a>
      <a href="#">F. A. Q.</a>
    </div>
    <div class="footer-group">
      <div class="footer-group-name">Информация</div>
      <a href="#">Преимущества</a>
      <a href="#">Гарантия и безопасность</a>
      <a href="#">Индивидуальный заказ</a>
      <a href="#">Акции</a>
    </div>
    <div class="footer-group">
      <div class="footer-group-name">Компания</div>
      <a href="#">О нас</a>
      <a href="#">Блог</a>
      <a href="#">Отзывы</a>
      <a href="#">Контакты</a>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  padding: 100px 60px;
  background: var(--black);

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 60px;
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(1, 1fr);
    padding: 60px 20px;
  }

  &-group {
    display: flex;
    flex-direction: column;
    gap: 14px;
    font-size: 14px;
    line-height: 140%;
    color: var(--white);

    &-name {
      color: var(--dark);
    }
  }
}
</style>
