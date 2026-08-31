<template>
  <div>
    <h1 class="chakra-heading xl page-title">Seller Performance</h1>

    <div class="chakra-card">
      <div class="table-wrap" style="max-height: 70vh; overflow-y: auto">
        <table class="data-table">
          <thead>
            <tr>
              <th>Rank</th>
              <th>Seller</th>
              <th>Kota</th>
              <th>State</th>
              <th class="num">Orders</th>
              <th class="num">Items</th>
              <th class="num">Products</th>
              <th class="num">Total Sales</th>
              <th class="num">Avg Review</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in sellers" :key="row.seller_id">
              <td>
                <span class="chakra-badge" :class="'badge-' + rankColor(row.seller_rank)">#{{ row.seller_rank }}</span>
              </td>
              <td class="mono">{{ shortId(row.seller_id) }}</td>
              <td>{{ row.seller_city }}</td>
              <td>{{ row.seller_state }}</td>
              <td class="num">{{ row.total_orders.toLocaleString('id-ID') }}</td>
              <td class="num">{{ row.total_items_sold.toLocaleString('id-ID') }}</td>
              <td class="num">{{ row.total_products_sold.toLocaleString('id-ID') }}</td>
              <td class="num sales-cell">
                R$ {{ row.total_sales.toLocaleString('id-ID', { maximumFractionDigits: 2 }) }}
              </td>
              <td class="num">{{ row.avg_review_score != null ? row.avg_review_score : '-' }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getData } from '../data'

const sellers = ref([])

function shortId(id) {
  return id ? id.slice(0, 10) + '…' : '-'
}

function rankColor(rank) {
  if (rank <= 3) return 'yellow'
  if (rank <= 10) return 'teal'
  return 'gray'
}

onMounted(async () => {
  try {
    sellers.value = await getData('sellers')
  } catch (err) {
    console.error('Gagal load data sellers:', err)
  }
})
</script>

<style scoped>
.page-title {
  margin-bottom: var(--space-6);
}

.mono {
  font-family: monospace;
  font-size: 12px;
}

.sales-cell {
  font-weight: 600;
}
</style>
