<script lang="ts" setup>
import { useTheme } from './c-card.theme';

const props = defineProps<{
  title?: string
}>();

const { title } = toRefs(props);

const theme = useTheme();
</script>

<template>
  <div class="c-card">
    <div v-if="title" class="c-card-title">
      {{ title }}
    </div>
    <slot />
  </div>
</template>

<style lang="less" scoped>
.c-card {
  // feature-card: white surface, hairline border, rounded.lg (12px), 24px padding
  background-color: v-bind('theme.backgroundColor');
  border: 1px solid v-bind('theme.borderColor');
  border-radius: var(--nt-radius-lg, 12px);
  padding: 24px;
  transition: border-color 0.2s ease-in-out;

  &-title {
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.125px;
    line-height: 1.4;
    margin-bottom: 16px;
  }
}
</style>
