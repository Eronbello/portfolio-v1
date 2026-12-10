<script setup lang="ts">
import { navbarData } from '~/data'

const links = [
  { to: '/#work', label: 'Work' },
  { to: '/#experience', label: 'Experience' },
  { to: '/blogs', label: 'Writing' },
  { to: '/#contact', label: 'Contact' },
]
</script>

<template>
  <div class="bar wrap">
    <NuxtLink to="/" class="name">
      {{ navbarData.homeTitle }}
    </NuxtLink>
    <nav aria-label="Main">
      <NuxtLink v-for="l in links" :key="l.to" v-magnetic :to="l.to">
        {{ l.label }}
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped>
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px 24px;flex-wrap:wrap;padding-block:22px}
.name{font:800 20px/1 var(--display);font-stretch:118%;letter-spacing:-.01em;text-decoration:none}
nav{display:flex;gap:6px 22px;flex-wrap:wrap;font-weight:600;font-size:16px}
nav a{text-decoration:none;padding:10px 0}
nav a:hover{text-decoration:underline}
</style>
