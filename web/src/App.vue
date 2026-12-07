<script setup>
import { RouterView } from 'vue-router'
import { provide, ref } from 'vue'

const theme = ref({
  background: '#303040',
})

provide('theme', theme)
</script>

<template>
  <div :style="{ '--app-background': theme.background }">
    <RouterView />
  </div>
</template>

<style scoped>
div {
  width: 100vw;
  height: 100vh;

  background-color: var(--app-background);
}
</style>
