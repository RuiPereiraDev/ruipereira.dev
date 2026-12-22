<script setup lang="ts">
defineProps<{
  title: string
}>()
</script>

<template>
  <section class="about-section">
    <h2 class="section-title">
      <span class="section-marker" aria-hidden="true">//</span>
      {{ title }}
    </h2>
    <div class="section-body">
      <slot />
    </div>
  </section>
</template>

<style scoped lang="scss">
.about-section {
  margin-block-start: 2rem;
  padding-block-start: 1.75rem;
  border-top: 1px solid var(--border-subtle);
}

.section-title {
  margin: 0 0 1rem;
  font-size: 0.9375rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.04em;
  color: var(--body-text-color);
  text-wrap: balance;
}

.section-marker {
  color: var(--primary);
  margin-inline-end: 0.45rem;
}
</style>
