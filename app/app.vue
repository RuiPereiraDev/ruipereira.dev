<script setup lang="ts">
const route = useRoute()

const pageTitle = () => {
  const title = route.meta.title
  if (title === null) return undefined
  return title ? `${title} - Rui Pereira` : 'Rui Pereira'
}

const pageDescription = () => {
  const description = route.meta.description
  if (description === null) return undefined
  return description ? `${description}` : 'Full-Stack Developer'
}

const includeSeoMeta = () => route.meta.useSeoMeta !== false

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: () => (includeSeoMeta() ? pageTitle() : undefined),
  ogDescription: () => (includeSeoMeta() ? pageDescription() : undefined),
  ogImage: () => (includeSeoMeta() ? 'https://ruipereira.dev/assets/img/avatar.png' : undefined),
  ogUrl: () => (includeSeoMeta() ? `https://ruipereira.dev${route.path}` : undefined),
  ogType: () => (includeSeoMeta() ? 'website' : undefined)
})

useHead({
  htmlAttrs: {
    lang: 'en'
  },
  link: [
    { rel: 'shortcut icon', href: '/favicon.ico', type: 'image/x-icon' },
    { rel: 'icon', href: '/favicon.ico', type: 'image/x-icon' }
  ]
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage/>
  </NuxtLayout>
</template>

<style lang="scss">
.page-leave-active {
  transition: opacity 0.4s, filter 0.4s;
}

.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.page-enter-active {
  animation: fadeInUp 1s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate3d(0, 100%, 0);
  }

  to {
    opacity: 1;
    transform: translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .page-leave-active,
  .page-enter-active {
    transition: none;
    animation: none;
  }
}
</style>
