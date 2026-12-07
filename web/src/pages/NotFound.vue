<script setup>
import ContentFrame from "@/components/elements/ContentFrame.vue";
import { RouterLink } from "vue-router";
</script>

<template>
  <ContentFrame>
    <header>
      <h1>ไม่พบหน้านี้</h1>
      <RouterLink to="/">กลับหน้าเมนู</RouterLink>
    </header>
  </ContentFrame>
</template>

<style scoped>
header {
  height: 100dvh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

header h1 {
  font-size: 4rem;
}
</style>