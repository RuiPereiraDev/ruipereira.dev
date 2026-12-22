<template>
  <nav class="navbar" aria-label="Primary">
    <div class="navbar-brand">
      <NuxtLink to="/">> ruipereira.dev</NuxtLink>
    </div>

    <div class="navbar-right">
      <NuxtLink to="/about">About</NuxtLink>
      <span class="separator" aria-hidden="true">//</span>
      <NuxtLink to="/projects">Projects</NuxtLink>
    </div>
  </nav>
</template>

<style scoped lang="scss">
@use '~/scss/mixins';

.navbar {
  width: 100%;
  z-index: 1;

  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: row;

  padding: 0.5rem 1rem;
  flex: 0 0 5em;

  .navbar-brand {
    font-weight: bold;
    font-size: 1.125rem;
    white-space: nowrap;
  }

  .navbar-right {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-direction: row;
  }

  .navbar-brand a.router-link-exact-active,
  .navbar-right a.router-link-active {
    color: var(--link-hover-color);
  }

  .separator {
    margin: 0 12px;
  }

  @include mixins.lg {
    width: 75%;
    margin: auto;

    @include mixins.xxl {
      width: 60%;
    }
  }
}
</style>
