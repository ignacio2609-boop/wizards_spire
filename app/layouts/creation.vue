<template>
  <div>
    <CreationFrame>
      <template #top>
        <CreationNavbar />
      </template>
      <template #tower>
        <TowerNav />
      </template>
      <slot />
    </CreationFrame>
    <AppFooter />
  </div>
</template>
