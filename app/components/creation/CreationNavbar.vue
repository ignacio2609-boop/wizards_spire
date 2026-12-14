<template>
  <div class="creation-navbar">
    <NuxtLink
      to="/"
      class="creation-navbar__title"
    >
      {{ $t('common.appName') }}
    </NuxtLink>
    <div class="creation-navbar__actions">
      <ThemeSwitcher />
      <LanguageSwitcher />
    </div>
  </div>
</template>
