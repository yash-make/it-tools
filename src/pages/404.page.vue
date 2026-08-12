<script setup lang="ts">
import { useHead } from '@vueuse/head';

useHead({ title: 'Page not found - IT Tools' });
</script>

<template>
  <div mt-20 flex flex-col items-center>
    <span text-90px lh-1 op-50>
      <icon-mdi:kettle-steam-outline />
    </span>

    <h1 m-0 mt-3 class="not-found-title">
      {{ $t('404.notFound') }}
    </h1>
    <div mt-4 class="not-found-body">
      {{ $t('404.sorry') }}
    </div>
    <div mb-8 class="not-found-body">
      {{ $t('404.maybe') }}
    </div>

    <c-button to="/" type="primary" round>
      {{ $t('404.backHome') }}
    </c-button>
  </div>
</template>

<style scoped lang="less">
.not-found-title {
  // heading-1 chrome per DESIGN-notion.md
  font-size: 40px;
  font-weight: 700;
  letter-spacing: -1px;
  line-height: 1.1;
  color: var(--nt-app-text, #000000);
}

.not-found-body {
  color: var(--nt-app-text-muted, #615d59);
  font-size: 16px;
  line-height: 1.5;
}
</style>
