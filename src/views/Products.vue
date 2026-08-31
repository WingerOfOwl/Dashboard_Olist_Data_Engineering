<template>
  <div>
    <h1 class="chakra-heading xl page-title">Top Products</h1>

    <div class="grid-2">
      <!-- Top 20 bar chart -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Top 20 Produk Terlaris</h2>
        <base-chart v-if="products.length" :option="chartOption" height="520px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>

      <!-- Table -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Detail Produk</h2>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Kategori</th>
                <th class="num">Terjual</th>
                <th class="num">Revenue</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in products" :key="row.product_id">
                <td class="mono">{{ shortId(row.product_id) }}</td>
                <td>{{ row.category }}</td>
                <td class="num">{{ row.total_sold.toLocaleString('id-ID') }}</td>
                <td class="num">R$ {{ row.total_revenue.toLocaleString('id-ID', { maximumFractionDigits: 2 }) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getData } from '../data'
import BaseChart from '../components/BaseChart.vue'

const products = ref([])

const chartOption = computed(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '10%', containLabel: true },
  xAxis: {
    type: 'category',
    data: products.value.map((d) => shortId(d.product_id)),
    axisLabel: { interval: 0, fontSize: 9 },
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: 'Terjual',
      type: 'bar',
      data: products.value.map((d) => d.total_sold),
      itemStyle: { color: '#38a169' },
    },
  ],
}))

function shortId(id) {
  return id ? id.slice(0, 8) + '…' : '-'
}

onMounted(async () => {
  try {
    products.value = await getData('products/top', { limit: 20 })
  } catch (err) {
    console.error('Gagal load data products:', err)
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: var(--space-6);
}

.grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-6);
}

.card-title {
  margin-bottom: var(--space-4);
}

.mono {
  font-family: monospace;
  font-size: 12px;
}

.loading {
  color: var(--chakra-gray-400);
  padding: 40px 0;
  text-align: center;
}

@media (max-width: 1100px) {
  .grid-2 { grid-template-columns: 1fr; }
}
</style>
