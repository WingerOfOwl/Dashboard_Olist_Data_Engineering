<template>
  <div>
    <h1 class="chakra-heading xl page-title">Customer Segmentation (RFM)</h1>
    <p class="chakra-text page-subtitle">
      Recency, Frequency, Monetary — segmentasi berdasarkan perilaku belanja customer.
    </p>

    <div v-if="rfm" class="grid-2">
      <!-- Segment distribution -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Distribusi Segment Customer</h2>
        <base-chart :option="segmentOption" height="360px" />
      </div>

      <!-- Segment stats -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Rata-rata Nilai per Segment</h2>
        <div class="segment-list">
          <div
            v-for="(avg, seg) in avgMonetary"
            :key="seg"
            class="segment-row"
            :style="{ background: segmentColors[seg]?.bg, color: segmentColors[seg]?.text }"
          >
            <span class="segment-name">{{ seg }}</span>
            <span class="segment-avg">R$ {{ Number(avg).toLocaleString('id-ID', { maximumFractionDigits: 2 }) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Sample table -->
    <div class="chakra-card table-card">
      <h2 class="chakra-heading md card-title">Contoh Customer (100 record)</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Customer Unique ID</th>
              <th class="num">Recency (hari)</th>
              <th class="num">Frequency</th>
              <th class="num">Monetary</th>
              <th>Segment</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rfmSample" :key="row.customer_unique_id">
              <td class="mono">{{ shortId(row.customer_unique_id) }}</td>
              <td class="num">{{ row.recency_days }}</td>
              <td class="num">{{ row.frequency }}</td>
              <td class="num">R$ {{ Number(row.monetary).toLocaleString('id-ID', { maximumFractionDigits: 2 }) }}</td>
              <td>
                <span class="chakra-badge" :class="'badge-' + badgeColor(row.customer_segment)">
                  {{ row.customer_segment }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getData } from '../data'
import BaseChart from '../components/BaseChart.vue'

const rfm = ref(null)

const segmentColors = {
  Champions: { bg: 'var(--chakra-green-50)', text: 'var(--chakra-green-500)' },
  'Loyal Customers': { bg: 'var(--chakra-teal-50)', text: 'var(--chakra-teal-600)' },
  'Potential Loyalists': { bg: 'var(--chakra-yellow-50)', text: 'var(--chakra-yellow-500)' },
  'At Risk': { bg: '#fffaf0', text: 'var(--chakra-orange-500)' },
  'Lost Customers': { bg: 'var(--chakra-red-50)', text: 'var(--chakra-red-500)' },
}

const segmentOption = computed(() => {
  const counts = rfm.value?.segment_counts || {}
  return {
    tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
    series: [
      {
        type: 'pie',
        radius: ['35%', '70%'],
        data: Object.entries(counts).map(([name, value]) => ({ name, value })),
        label: { formatter: '{b}\n{d}%' },
      },
    ],
  }
})

const avgMonetary = computed(() => rfm.value?.avg_monetary || {})

const rfmSample = computed(() => rfm.value?.sample || [])

function shortId(id) {
  return id ? id.slice(0, 12) + '…' : '-'
}

function badgeColor(seg) {
  const map = {
    Champions: 'green',
    'Loyal Customers': 'teal',
    'Potential Loyalists': 'yellow',
    'At Risk': 'orange',
    'Lost Customers': 'red',
  }
  return map[seg] || 'gray'
}

onMounted(async () => {
  try {
    rfm.value = await getData('rfm')
  } catch (err) {
    console.error('Gagal load data RFM:', err)
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: 4px;
}

.page-subtitle {
  color: var(--chakra-gray-500);
  margin-bottom: var(--space-6);
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
  margin-bottom: var(--space-6);
}

.card-title {
  margin-bottom: var(--space-4);
}

.segment-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  margin-top: var(--space-4);
}

.segment-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-4);
  border-radius: var(--radius-md);
  font-weight: 600;
}

.table-card {
  margin-top: var(--space-6);
}

.mono {
  font-family: monospace;
  font-size: 12px;
}
</style>
