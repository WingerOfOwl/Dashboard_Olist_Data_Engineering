<template>
  <div>
    <h1 class="chakra-heading xl page-title">Sales Analytics</h1>

    <div class="grid-2">
      <!-- Revenue per category -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Revenue per Kategori (Top 15)</h2>
        <base-chart v-if="categoryData.length" :option="categoryOption" height="480px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>

      <!-- Revenue per state -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Revenue per State</h2>
        <base-chart v-if="stateData.length" :option="stateOption" height="480px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>
    </div>

    <!-- Sales per city table -->
    <div class="chakra-card table-card">
      <h2 class="chakra-heading md card-title">Top 15 Kota dengan Penjualan Tertinggi</h2>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Kota</th>
              <th>State</th>
              <th class="num">Total Orders</th>
              <th class="num">Total Revenue</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in cityData.slice(0, 15)" :key="row.city">
              <td>{{ row.city }}</td>
              <td>{{ row.state }}</td>
              <td class="num">{{ row.total_orders.toLocaleString('id-ID') }}</td>
              <td class="num">R$ {{ row.total_revenue.toLocaleString('id-ID', { maximumFractionDigits: 2 }) }}</td>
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

const categoryData = ref([])
const stateData = ref([])
const cityData = ref([])

const categoryOption = computed(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '15%', containLabel: true },
  xAxis: {
    type: 'category',
    data: categoryData.value.slice(0, 15).map((d) => d.category),
    axisLabel: { rotate: 40, interval: 0, fontSize: 10 },
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: 'Revenue',
      type: 'bar',
      data: categoryData.value.slice(0, 15).map((d) => d.total_revenue),
      itemStyle: { color: '#3182ce' },
    },
  ],
}))

const stateOption = computed(() => ({
  tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: { type: 'category', data: stateData.value.map((d) => d.state) },
  yAxis: { type: 'value' },
  series: [
    {
      name: 'Revenue',
      type: 'bar',
      data: stateData.value.map((d) => d.total_revenue),
      itemStyle: { color: '#dd6b20' },
    },
  ],
}))

onMounted(async () => {
  try {
    const [catRes, stateRes, cityRes] = await Promise.all([
      getData('revenue/category'),
      getData('revenue/state'),
      getData('sales/city'),
    ])
    categoryData.value = catRes
    stateData.value = stateRes
    cityData.value = cityRes
  } catch (err) {
    console.error('Gagal load data sales:', err)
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

.table-card {
  margin-top: var(--space-6);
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
