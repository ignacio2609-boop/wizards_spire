import { storeToRefs } from 'pinia';
import { GENERIC_SHEET_FIELDS } from '#shared/sheets/generic';
import { resolveSheetLocale, sheetTemplatePath } from '#shared/sheets/templates';
import { srdNameById } from '~/data/srd-translations';
import { useCharacterStore } from '~/stores/character';
import { STARTING_LEVEL } from '~/types/character';
import type { SheetLabels } from '~/utils/genericSheet';

// Kept until the next sheet is opened, so the tab showing it can still save it
let openedSheetUrl: string | undefined;

export const useCharacterSheet = () => {
  const { locale, t, loadLocaleMessages } = useI18n();
  const { concept, abilityScores, savingThrowProficiencies } = storeToRefs(useCharacterStore());
  const { baseURL } = useRuntimeConfig().app;

  const sheetLocale = computed(() => resolveSheetLocale('generic', locale.value));

  const emptySheetUrl = computed(
    () => `${baseURL}${sheetTemplatePath('generic', sheetLocale.value)}`
  );

  const buildFilledSheet = async (): Promise<Uint8Array<ArrayBuffer>> => {
    const labelLocale = sheetLocale.value;
    await loadLocaleMessages(labelLocale);

    const labels: SheetLabels = {
      srdName: (collection, id) => srdNameById(labelLocale, collection, id),
      alignmentName: (alignment) =>
        t(`common.alignments.${alignment}`, {}, { locale: labelLocale }),
    };
    const template = await $fetch<ArrayBuffer>(emptySheetUrl.value, {
      responseType: 'arrayBuffer',
    });

    return fillSheet(
      template,
      GENERIC_SHEET_FIELDS,
      characterToGenericSheetValues(
        {
          concept: concept.value,
          level: STARTING_LEVEL,
          abilityScores: abilityScores.value,
          savingThrowProficiencies: savingThrowProficiencies.value,
        },
        labels
      )
    );
  };

  const openFilledSheet = async (): Promise<void> => {
    // Opened before the await: past it the browser no longer ties the tab to the click and blocks it
    const tab = window.open('', '_blank');
    if (!tab) throw new Error('The browser blocked the tab for the sheet');

    try {
      const bytes = await buildFilledSheet();
      if (openedSheetUrl) URL.revokeObjectURL(openedSheetUrl);
      openedSheetUrl = URL.createObjectURL(
        new File([bytes], sheetFileName(concept.value.characterName), { type: 'application/pdf' })
      );
      tab.location.href = openedSheetUrl;
    } catch (error) {
      tab.close();
      throw error;
    }
  };

  return { sheetLocale, emptySheetUrl, buildFilledSheet, openFilledSheet };
};
