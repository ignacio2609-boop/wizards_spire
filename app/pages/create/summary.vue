<script setup lang="ts">
const { emptySheetUrl, openFilledSheet } = useCharacterSheet();
const isOpening = ref(false);
const openFailed = ref(false);

const onViewSheet = async () => {
  isOpening.value = true;
  openFailed.value = false;
  try {
    await openFilledSheet();
  } catch (error) {
    console.error(error);
    openFailed.value = true;
  } finally {
    isOpening.value = false;
  }
};
</script>

<template>
  <section class="flex flex-col gap-6">
    <p>{{ $t('create.summary.intro') }}</p>

    <div class="flex flex-col gap-2">
      <button
        type="button"
        class="btn btn-primary"
        :disabled="isOpening"
        @click="onViewSheet"
      >
        <span
          v-if="isOpening"
          class="loading loading-spinner"
        />
        {{ $t('create.form.viewSheet') }}
      </button>
      <a
        :href="emptySheetUrl"
        download
        class="btn btn-ghost"
      >
        {{ $t('create.form.downloadEmptySheet') }}
      </a>
      <div
        v-if="openFailed"
        role="alert"
        class="alert alert-error"
      >
        {{ $t('create.form.sheetError') }}
      </div>
    </div>
  </section>
</template>
