<script setup>
import { siteMetaData } from './data'

useHead({
  htmlAttrs: { lang: 'en' },
  meta: () => siteMetaData,
  script: [{ innerHTML: 'document.documentElement.classList.add(\'js\')', tagPosition: 'head' }],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap' },
  ],
})
</script>

<template>
  <div>
    <NuxtLoadingIndicator color="#FFC83D" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>
