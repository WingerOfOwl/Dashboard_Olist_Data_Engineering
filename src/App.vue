<template>
  <div class="app-shell">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="sidebar-header">
        <h1 class="chakra-heading lg sidebar-title">Olist Dashboard</h1>
        <p class="chakra-text sidebar-subtitle">E-Commerce Analytics</p>
      </div>
      <nav class="sidebar-nav">
        <router-link
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          {{ item.label }}
        </router-link>
      </nav>
      <div class="sidebar-footer">
        <p class="chakra-text">Olist Brazilian E-Commerce<br />Pipeline Data Engineering</p>
      </div>
    </aside>

    <!-- Main content -->
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { path: '/', label: '📊 Overview' },
  { path: '/sales', label: '💰 Sales' },
  { path: '/customers', label: '👥 Customers (RFM)' },
  { path: '/sellers', label: '🏪 Sellers' },
  { path: '/products', label: '📦 Products' },
]

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
.app-shell {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 260px;
  flex-shrink: 0;
  background: #fff;
  border-right: 1px solid var(--chakra-gray-200);
  display: flex;
  flex-direction: column;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
}

.sidebar-header {
  padding: var(--space-6);
  border-bottom: 1px solid var(--chakra-gray-200);
}

.sidebar-title {
  color: var(--chakra-teal-600);
  margin-bottom: 2px;
}

.sidebar-subtitle {
  font-size: 0.875rem;
  color: var(--chakra-gray-500);
}

.sidebar-nav {
  padding: var(--space-4);
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.nav-item {
  display: block;
  padding: 10px 16px;
  border-radius: var(--radius-md);
  color: var(--chakra-gray-700);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  transition: background 0.15s;
}

.nav-item:hover {
  background: var(--chakra-gray-100);
}

.nav-item.active {
  background: var(--chakra-teal-50);
  color: var(--chakra-teal-700);
}

.sidebar-footer {
  padding: var(--space-6);
  font-size: 0.75rem;
  color: var(--chakra-gray-400);
}

.main-content {
  margin-left: 260px;
  flex: 1;
  padding: var(--space-8);
}
</style>
