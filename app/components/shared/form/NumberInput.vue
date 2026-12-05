<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue: number;
    label: string;
    describedBy?: string;
    step?: number | 'any';
    disabled?: boolean;
  }>(),
  {
    step: 'any',
  },
);

const emit = defineEmits<{
  'update:modelValue': [value: number];
}>();

async function onChange(event: Event): Promise<void> {
  const input = event.target as HTMLInputElement;
  const value = input.value.trim() === '' ? Number.NaN : Number(input.value);
  if (Number.isFinite(value) && value !== props.modelValue) emit('update:modelValue', value);
  // Reconcile after parent validation, even if its bounded value equals the previous model.
  await nextTick();
  input.value = String(props.modelValue);
}

</script>

<template>
  <input
    class="min-h-[2.4rem] w-full rounded-none border border-line bg-background px-[0.55rem] text-[0.65rem] text-foreground outline-none focus-visible:border-line-strong disabled:cursor-not-allowed disabled:opacity-45"
    type="number"
    :value="modelValue"
    :step="step"
    :disabled="disabled"
    :aria-label="label"
    :aria-describedby="describedBy"
    @change="onChange"
    @blur="onChange"
  />
</template>
