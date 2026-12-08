<script setup>
import ContentFrame from "@/components/elements/ContentFrame.vue";
import { RouterLink } from "vue-router";
import { inject } from "vue";

const theme = inject('theme')

theme.value.background = '#303040'
</script>

<template>
  <div class="ground">
    <ContentFrame>
      <div class="poster-frame">
        <img src="/images/Poster.jpg" alt="Poster">
      </div>
    </ContentFrame>
    <ContentFrame>
      <div class="menu-frame">
        <div class="button-frame">
          <router-link to="/games">
            /games
          </router-link>
        </div>
        <div class="button-frame">
          <router-link to="/devices">
            /devices
          </router-link>
        </div>
        <div class="button-frame">
          <router-link to="/admin">
            /admin
          </router-link>
        </div>
      </div>
    </ContentFrame>
  </div>
</template>

<style scoped>
.ground {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.poster-frame {
  width: 100%;
  height: fit-content;

  background: var(--c-bl2);

  padding: var(--space-1);
}

.poster-frame img {
  width: 100%;
}

.menu-frame {
  width: 100%;
  height: fit-content;

  background: var(--c-bl1);

  padding: var(--space-1);
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: var(--space-1);
}

.menu-frame .button-frame {
  height: 100%;

  background: var(--c-w4);
  opacity: 60%;

  transition: all 500ms ease;
}

.menu-frame .button-frame:hover {
  transition: all 250ms ease;
  opacity: 1;
}

.menu-frame .button-frame a {
  width: 100%;
  height: 100%;
  color: var(--c-bl1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.menu-frame .button-frame a:hover {
  background: none;
}
</style>