<template>
  <div>
    <h1 class="chakra-heading xl page-title">Overview</h1>

    <!-- KPI Cards -->
    <div v-if="kpi" class="kpi-grid">
      <kpi-card label="Total Revenue" :value="kpi.total_revenue" prefix="R$ " color="var(--chakra-teal-600)" />
      <kpi-card label="Total Orders" :value="kpi.total_orders" color="var(--chakra-blue-600)" />
      <kpi-card label="Items Sold" :value="kpi.total_items_sold" color="var(--chakra-purple-500)" />
      <kpi-card label="Avg Order Value" :value="kpi.avg_order_value" prefix="R$ " color="var(--chakra-orange-500)" />
      <kpi-card label="Customers" :value="kpi.total_customers" color="var(--chakra-green-500)" />
      <kpi-card label="Sellers" :value="kpi.total_sellers" color="#d53f8c" />
      <kpi-card label="Products" :value="kpi.total_products" color="#00a3c4" />
      <kpi-card label="Data Source" value="CSV Staging" subtitle="data/proceed dari pipeline" color="var(--chakra-gray-500)" />
    </div>

    <div class="grid-2">
      <!-- Revenue per month -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Revenue per Bulan</h2>
        <base-chart v-if="revenueData.length" :option="revenueOption" height="360px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>

      <!-- Order status -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Order Status</h2>
        <base-chart v-if="orderStatus.length" :option="orderStatusOption" height="360px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>
    </div>

    <div class="grid-2">
      <!-- Review distribution -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Distribusi Review Score</h2>
        <base-chart v-if="reviewDist.length" :option="reviewOption" height="320px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>

      <!-- Payment types -->
      <div class="chakra-card">
        <h2 class="chakra-heading md card-title">Metode Pembayaran</h2>
        <base-chart v-if="paymentDist.length" :option="paymentOption" height="320px" />
        <p v-else class="chakra-text loading">Loading...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getData } from '../data'
import KpiCard from '../components/KpiCard.vue'
import BaseChart from '../components/BaseChart.vue'

const kpi = ref(null)
const revenueData = ref([])
const orderStatus = ref([])
const reviewDist = ref([])
const paymentDist = ref([])

const revenueOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: {
    type: 'category',
    data: revenueData.value.map((d) => d.month_str),
  },
  yAxis: { type: 'value' },
  series: [
    {
      name: 'Revenue',
      type: 'line',
      smooth: true,
      areaStyle: { opacity: 0.2 },
      data: revenueData.value.map((d) => d.total_revenue),
      itemStyle: { color: '#319795' },
    },
  ],
}))

const orderStatusOption = computed(() => ({
  tooltip: { trigger: 'item' },
  series: [
    {
      type: 'pie',
      radius: ['40%', '70%'],
      data: orderStatus.value.map((d) => ({ name: d.order_status, value: d.count })),
    },
  ],
}))

const reviewOption = computed(() => ({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: reviewDist.value.map((d) => `${d.score} bintang`) },
  yAxis: { type: 'value' },
  series: [
    {
      type: 'bar',
      data: reviewDist.value.map((d) => d.count),
      itemStyle: { color: '#805ad5' },
      barWidth: '40%',
    },
  ],
}))

const paymentOption = computed(() => ({
  tooltip: { trigger: 'item' },
  series: [
    {
      type: 'pie',
      radius: '60%',
      data: paymentDist.value.map((d) => ({ name: d.payment_type, value: d.count })),
    },
  ],
}))

onMounted(async () => {
  try {
    const [kpiRes, revRes, statusRes, reviewRes, payRes] = await Promise.all([
      getData('kpi'),
      getData('revenue/month'),
      getData('orders/status'),
      getData('reviews/distribution'),
      getData('payments/distribution'),
    ])
    kpi.value = kpiRes
    revenueData.value = revRes
    orderStatus.value = statusRes
    reviewDist.value = reviewRes
    paymentDist.value = payRes
  } catch (err) {
    console.error('Gagal load data overview:', err)
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: var(--space-6);
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-6);
  margin-bottom: var(--space-8);
}

.grid-2 {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--space-6);
  margin-top: var(--space-6);
}

.grid-2 + .grid-2 {
  grid-template-columns: 1fr 1fr;
}

.card-title {
  margin-bottom: var(--space-4);
}

.loading {
  color: var(--chakra-gray-400);
  padding: 40px 0;
  text-align: center;
}

@media (max-width: 1100px) {
  .kpi-grid { grid-template-columns: repeat(2, 1fr); }
  .grid-2, .grid-2 + .grid-2 { grid-template-columns: 1fr; }
}
</style>
