import { mountSuspended } from '@nuxt/test-utils/runtime';
import { describe, expect, it } from 'vitest';
import { defineComponent, h } from 'vue';
import { useTowerFloors } from '~/composables/useTowerFloors';

const useFloorsAt = async (route: string) => {
  let floors!: ReturnType<typeof useTowerFloors>;
  await mountSuspended(
    defineComponent({
      setup() {
        floors = useTowerFloors();
        return () => h('span');
      },
    }),
    { route }
  );
  return floors;
};

describe('useTowerFloors', () => {
  it('knows the floors around the current one', async () => {
    const { current, previous, next } = await useFloorsAt('/create/abilities');

    expect(current.value).toBe('abilities');
    expect(previous.value).toBe('concept');
    expect(next.value).toBe('summary');
  });

  it('has nothing below the ground floor', async () => {
    const { previous } = await useFloorsAt('/create/concept');

    expect(previous.value).toBeUndefined();
  });

  it('has nothing above the summary', async () => {
    const { next } = await useFloorsAt('/create/summary');

    expect(next.value).toBeUndefined();
  });

  it('is on no floor outside the tower', async () => {
    const { current, next } = await useFloorsAt('/dice');

    expect(current.value).toBeUndefined();
    expect(next.value).toBeUndefined();
  });
});
