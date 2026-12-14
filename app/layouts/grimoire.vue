<template>
  <div>
    <GrimoireBook>
      <template #cover>
        <GrimoireNavbar />
      </template>
      <template #tower>
        <TowerNav />
      </template>
      <slot />
    </GrimoireBook>
    <AppFooter />
  </div>
</template>
