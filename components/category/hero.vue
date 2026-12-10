<script setup lang="ts">
import { categoryPage } from '~/data'
</script>

<template>
  <div class="wrap" style="padding-block: 48px 24px">
    <h1 class="h-display" style="font-size: clamp(36px, 5vw, 60px); margin-bottom: 12px">
      {{ categoryPage.title }}
    </h1>
    <p class="lede" style="color: var(--ink-2)">
      {{ categoryPage.description }}
    </p>
  </div>
</template>
