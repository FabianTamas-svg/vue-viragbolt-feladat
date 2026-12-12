<template>
  <section class="container py-5">
    <div class="d-flex justify-content-between align-items-end mb-4">
      <div>
        <span class="eyebrow">Nézd meg kínálatunkat</span>
        <h1 class="h2 fw-bold mt-2">Virágaink</h1>
      </div>
    </div>

    <div v-if="store.loading" class="alert alert-info">Virágok betöltése folyamatban...</div>
    <div v-else-if="store.error" class="alert alert-danger">{{ store.error }}</div>
    <div v-else-if="store.flowers.length === 0" class="alert alert-secondary">
      Jelenleg nincs megjeleníthető virág.
    </div>

    <div v-else class="row g-4">
      <article v-for="flower in store.flowers" :key="flower.id" class="col-sm-6 col-lg-4 col-xl-3">
        <div class="card flower-card h-100">
          <img
            v-if="flower.photo"
            :src="flower.photo"
            class="card-img-top flower-list-image"
            :alt="flower.name || 'Virág'"
          />
          <div v-else class="flower-list-image image-placeholder">
            <i class="bi bi-image"></i>
          </div>
          <div class="card-body d-flex flex-column">
            <h2 class="h5 card-title mb-3">{{ flower.name || 'Névtelen virág' }}</h2>
            <button class="btn btn-success mt-auto" type="button" @click="showDetails(flower.id)">
              Részletek
            </button>
          </div>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useFlowersStore } from '../stores/flowers'

const store = useFlowersStore()
const router = useRouter()

onMounted(store.fetchFlowers)

function showDetails(id) {
  console.log('Virág azonosító:', id)
  if (id !== undefined && id !== null) {
    router.push({ name: 'flower-detail', params: { id } })
  }
}
</script>
