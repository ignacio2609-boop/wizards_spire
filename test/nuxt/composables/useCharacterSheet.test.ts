import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime';
import { PDFDocument } from 'pdf-lib';
import { afterEach, describe, expect, it, vi } from 'vitest';
import type { Locale } from 'vue-i18n';
import { defineComponent, h } from 'vue';
import { useCharacterStore } from '~/stores/character';

for (const locale of ['en', 'es']) {
  const path = `/sheets/generic-${locale}.pdf`;
  registerEndpoint(path, () => readFile(join(process.cwd(), 'public', path)));
}

const setLocale = (locale: Locale) => {
  useNuxtApp().$i18n.locale.value = locale;
};

const useSheet = async () => {
  let sheet!: ReturnType<typeof useCharacterSheet>;
  await mountSuspended(
    defineComponent({
      setup() {
        sheet = useCharacterSheet();
        return () => h('span');
      },
    })
  );
  return sheet;
};

describe('useCharacterSheet', () => {
  afterEach(() => {
    setLocale('en');
    useCharacterStore().$reset();
  });

  it('points the empty sheet to the template of the active locale', async () => {
    const { emptySheetUrl } = await useSheet();
    expect(emptySheetUrl.value).toBe('/sheets/generic-en.pdf');

    setLocale('es');

    expect(emptySheetUrl.value).toBe('/sheets/generic-es.pdf');
  });

  it('fills the sheet with the character, naming its choices in the sheet language', async () => {
    setLocale('es');
    Object.assign(useCharacterStore().concept, {
      characterName: 'Íñigo',
      classes: ['wizard'],
      background: 'soldier',
      alignment: 'lawfulGood',
    });

    const filled = await (await useSheet()).buildFilledSheet();

    const form = (await PDFDocument.load(filled)).getForm();
    expect(form.getTextField('characterName').getText()).toBe('Íñigo');
    expect(form.getTextField('classes').getText()).toBe('Mago');
    expect(form.getTextField('background').getText()).toBe('Soldado');
    expect(form.getTextField('alignment').getText()).toBe('Legal Bueno');
  });

  it('fills the ability scores, modifiers and saving throws of the character', async () => {
    const store = useCharacterStore();
    Object.assign(store.concept, { classes: ['wizard'], background: 'acolyte' });
    store.assignAbilityScore('int', 0);
    store.assignAbilityScore('str', 5);
    store.abilities.backgroundBonus = { int: 2, wis: 1 };

    const filled = await (await useSheet()).buildFilledSheet();

    const form = (await PDFDocument.load(filled)).getForm();
    expect(form.getTextField('int').getText()).toBe('17');
    expect(form.getTextField('intMod').getText()).toBe('+3');
    expect(form.getTextField('intSave').getText()).toBe('+5');
    expect(form.getCheckBox('intSaveProf').isChecked()).toBe(true);
    expect(form.getTextField('str').getText()).toBe('8');
    expect(form.getTextField('strMod').getText()).toBe('-1');
    expect(form.getTextField('strSave').getText()).toBe('-1');
    expect(form.getCheckBox('strSaveProf').isChecked()).toBe(false);
    expect(form.getTextField('dex').getText()).toBeUndefined();
  });
});

describe('openFilledSheet', () => {
  const fakeTab = () => ({ location: { href: '' }, close: vi.fn() });

  afterEach(() => {
    useCharacterStore().$reset();
    vi.restoreAllMocks();
  });

  it('shows the filled sheet in a new tab, named after the character', async () => {
    useCharacterStore().concept.characterName = 'Íñigo';
    const tab = fakeTab();
    vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window);
    const createObjectURL = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:sheet');

    await (await useSheet()).openFilledSheet();

    const sheet = createObjectURL.mock.calls[0]?.[0] as File;
    expect(sheet.name).toBe('Íñigo.pdf');
    expect(sheet.type).toBe('application/pdf');
    expect(tab.location.href).toBe('blob:sheet');
  });

  it('fails when the browser blocks the tab', async () => {
    vi.spyOn(window, 'open').mockReturnValue(null);

    await expect((await useSheet()).openFilledSheet()).rejects.toThrow(/blocked/);
  });

  it('closes the tab when the sheet cannot be shown', async () => {
    const tab = fakeTab();
    vi.spyOn(window, 'open').mockReturnValue(tab as unknown as Window);
    vi.spyOn(URL, 'createObjectURL').mockImplementation(() => {
      throw new Error('out of memory');
    });

    await expect((await useSheet()).openFilledSheet()).rejects.toThrow('out of memory');
    expect(tab.close).toHaveBeenCalled();
  });
});
