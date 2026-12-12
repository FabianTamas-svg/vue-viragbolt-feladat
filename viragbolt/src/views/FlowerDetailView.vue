<template>
  <section class="container py-5">
    <div v-if="store.loading" class="alert alert-info">Virág részleteinek betöltése...</div>
    <div v-else-if="store.error" class="alert alert-danger">{{ store.error }}</div>

    <div v-else-if="!flower" class="text-center py-5">
      <i class="bi bi-flower1 missing-icon"></i>
      <h1 class="h3 mt-3">A virág nem található</h1>
      <p class="text-secondary">Ehhez az azonosítóhoz nem tartozik virág.</p>
      <RouterLink class="btn btn-success" to="/flowers">Vissza a virágokhoz</RouterLink>
    </div>

    <div v-else class="detail-card mx-auto">
      <div class="row g-0">
        <div class="col-md-5">
          <img
            v-if="flower.photo"
            :src="flower.photo"
            class="detail-image"
            :alt="flower.name || 'Virág'"
          />
          <div v-else class="detail-image image-placeholder">
            <i class="bi bi-image"></i>
          </div>
        </div>
        <div class="col-md-7">
          <div class="p-4 p-lg-5">
            <div class="d-flex justify-content-between align-items-start gap-3">
              <div>
                <h1 class="h2 fw-bold">{{ flower.name || 'Névtelen virág' }}</h1>
                <p class="text-success fw-semibold mb-3">{{ typeLabel }}</p>
              </div>
              <span :class="stockBadgeClass">{{ stockLabel }}</span>
            </div>

            <p class="detail-price">{{ formattedPrice }}</p>

            <div class="mb-4">
              <h2 class="h6 fw-bold mb-2">Színek</h2>
              <template v-if="colors.length">
                <span v-for="color in colors" :key="color" class="badge rounded-pill bg-light text-dark border me-2">
                  {{ color }}
                </span>
              </template>
              <span v-else class="text-secondary">nincs megadva</span>
            </div>

            <div class="form-check mb-4">
              <input id="fragrant" class="form-check-input" type="checkbox" :checked="flower.fragrant === true" disabled />
              <label class="form-check-label" for="fragrant">Illatos</label>
            </div>

            <div class="mb-4">
              <h2 class="h6 fw-bold mb-2">Leírás</h2>
              <p class="text-secondary mb-0">{{ flower.description?.trim() || 'Nincs leírás' }}</p>
            </div>

            <div class="d-flex flex-wrap gap-2">
              <button class="btn btn-success px-4" type="button" :disabled="stock === 0">
                <i class="bi bi-bag me-2"></i>Kosárba
              </button>
              <RouterLink class="btn btn-outline-success" to="/flowers">
                <i class="bi bi-arrow-left me-2"></i>Vissza a virágokhoz
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useFlowersStore } from '../stores/flowers'

const route = useRoute()
const store = useFlowersStore()

onMounted(store.fetchFlowers)

const flower = computed(() => {
  const id = Number(route.params.id)
  return store.flowers.find((item) => item.id === id)
})

const stock = computed(() => {
  const value = Number(flower.value?.stock)
  return Number.isFinite(value) && value > 0 ? value : 0
})

const typeLabel = computed(() => {
  if (flower.value?.type === 'cut') return 'Vágott virág'
  if (flower.value?.type === 'potted') return 'Cserepes növény'
  return 'Virág'
})

const formattedPrice = computed(() => {
  const price = Number(flower.value?.price)
  if (!Number.isFinite(price)) return 'Nincs megadva'
  return `${new Intl.NumberFormat('hu-HU').format(price)} Ft`
})

const colors = computed(() => (
  Array.isArray(flower.value?.colors) ? flower.value.colors.filter(Boolean) : []
))

const stockLabel = computed(() => {
  if (stock.value === 0) return 'Elfogyott'
  if (stock.value <= 5) return `Már csak ${stock.value} db`
  return `Készleten: ${stock.value} db`
})

const stockBadgeClass = computed(() => {
  if (stock.value === 0) return 'badge stock-badge bg-danger'
  if (stock.value <= 5) return 'badge stock-badge bg-warning text-dark'
  return 'badge stock-badge bg-success'
})
</script>
