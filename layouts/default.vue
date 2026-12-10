<script setup lang="ts">
const route = useRoute()
</script>

<template>
  <div class="shell">
    <a href="#main" class="skip">Skip to content</a>
    <header :class="{ cobalt: route.path === '/' || route.path.startsWith('/work/') }">
      <MainHeader />
    </header>
    <main id="main">
      <slot />
    </main>
    <footer>
      <MainFooter />
    </footer>
    <CursorGem />
  </div>
</template>

<style scoped>
.shell{display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr);min-height:100vh}
.skip{position:absolute;left:12px;top:-60px;background:var(--sun);color:var(--ink);padding:10px 14px;border-radius:8px;font-weight:600;z-index:10}
.skip:focus{top:12px}
</style>
