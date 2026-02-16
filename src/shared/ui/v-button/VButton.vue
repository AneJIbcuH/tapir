<script setup lang="ts">
import { computed } from "vue";

interface Props {
  variant?: "red" | "outline";
}

const { variant = "red" } = defineProps<Props>();
const classes = computed(() => ["btn", `btn-${variant}`]);
</script>

<template>
  <button :class="classes">
    <slot></slot>
  </button>
</template>

<style lang="scss" scoped>
.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 10px 24px;
  font-size: 14px;
  line-height: 143%;
  background: var(--red);
  color: var(--white);
  user-select: none;
  transition: all 0.2s ease-out;

  &:hover {
    opacity: 0.5;
  }

  &:active {
    transform: translateY(-5px);
  }
}

.btn-outline {
  color: var(--black);
  border: 1px solid var(--black);
  background: var(--white);
}
</style>
