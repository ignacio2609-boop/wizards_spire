<template>
  <div class="grimoire-navbar">
    <NuxtLink
      to="/"
      class="grimoire-title"
    >
      {{ $t('common.appName') }}
    </NuxtLink>
    <div class="grimoire-navbar__actions">
      <ThemeSwitcher />
      <LanguageSwitcher />
    </div>
  </div>
</template>
