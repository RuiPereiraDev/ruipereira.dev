<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const errorStatus = computed(() => props.error?.status)
const errorTitle = computed(() => {
  const message = props.error?.statusText || props.error?.message || 'Something went wrong'
  if (errorStatus.value && !message.includes(String(errorStatus.value))) {
    return `${errorStatus.value} — ${message}`
  }
  return message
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

useSeoMeta({
  title: 'Oops! - Rui Pereira',
  description: errorTitle,
  robots: 'noindex, nofollow'
})

const handleError = () => clearError({ redirect: '/' })
</script>

<template>
  <main class="main">
    <h1 class="title">{{ errorTitle }}</h1>
    <p class="description">Oops! <a href="/" @click.prevent="handleError">Click here</a> to go back home.</p>
  </main>
</template>

<style scoped lang="scss">
.main {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 1rem;
}

.title {
  color: var(--primary);
}

.description {
  padding: 8px 0;
}
</style>
