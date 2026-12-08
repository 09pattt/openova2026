<script setup>
import ContentFrame from "@/components/elements/ContentFrame.vue";
import { inject } from "vue";

const theme = inject('theme')

theme.value.background = '#eaeaea'
</script>

<template>
  <div class="ground">
    <ContentFrame>
      <main>
        <div class="title-frame">
          <h1>เข้าสู่ระบบ</h1>
        </div>
        <div class="form-frame">
          <div class="form-block">
            <div class="indicator">Permission Token</div>
            <input class="input" type="password" placeholder="Enter here">
          </div>
          <div class="button_block">
            <button>Confirm</button>
          </div>
        </div>
      </main>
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

main {
  --row-height: 40px;
}

.title-frame {
  padding: 1rem 0;
  background: var(--c-bl2);
}

.title-frame h1 {
  text-align: center;
}

.form-frame {
  background: var(--c-bl4);

  padding: var(--space-1);
  display: grid;
  grid-template-columns: 1fr;
  row-gap: var(--space-1);
}

.form-frame .form-block {
  width: 100%;
  height: fit-content;

  display: flex;
  flex-direction: column;
}

.form-frame .form-block .indicator {
  width: 100%;
  background: #606060;

  padding-left: var(--space-1);
}

.form-frame .form-block input {
  width: 100%;
  height: var(--row-height);
  background: var(--c-w4);
  border: none;

  padding-left: var(--space-1);
}

.form-frame .button_block {
  width: 100%;
  height: fit-content;

  display: flex;
  justify-content: end;
}

.form-frame .button_block button {
  color: var(--c-w1);
  background: var(--c-b1);
  border: none;
  border-radius: 0;
  cursor: pointer;

  padding: var(--space-1);
}
</style>