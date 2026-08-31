<template>
  <div class="chakra-card kpi-card">
    <p class="chakra-text kpi-label">{{ label }}</p>
    <h2 class="chakra-heading xl kpi-value" :style="{ color: color || 'var(--chakra-gray-800)' }">
      {{ formattedValue }}
    </h2>
    <p v-if="subtitle" class="chakra-text kpi-subtitle">{{ subtitle }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: { type: String, required: true },
  value: { type: [Number, String], required: true },
  prefix: { type: String, default: '' },
  suffix: { type: String, default: '' },
  color: { type: String, default: '' },
  subtitle: { type: String, default: '' },
})

const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    return props.prefix + props.value.toLocaleString('id-ID', {
      maximumFractionDigits: 2,
    }) + props.suffix
  }
  return props.prefix + props.value + props.suffix
})
</script>

<style scoped>
.kpi-card {
  padding: var(--space-5);
}

.kpi-label {
  font-size: 0.875rem;
  color: var(--chakra-gray-500);
  margin-bottom: 4px;
}

.kpi-value {
  font-size: 1.6rem;
}

.kpi-subtitle {
  font-size: 0.75rem;
  color: var(--chakra-gray-400);
  margin-top: 4px;
}
</style>
