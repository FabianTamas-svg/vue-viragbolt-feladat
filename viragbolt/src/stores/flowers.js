import { defineStore } from 'pinia'

export const useFlowersStore = defineStore('flowers', {
  state: () => ({
    flowers: [],
    loading: false,
    error: '',
  }),
  actions: {
    async fetchFlowers() {
      if (this.flowers.length) return
      this.loading = true
      this.error = ''
      try {
        const response = await fetch('http://localhost:3000/flowers')
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        const data = await response.json()
        this.flowers = Array.isArray(data) ? data : []
      } catch (error) {
        this.error = 'A virágok betöltése sikertelen. Ellenőrizze, hogy a JSON API elérhető-e.'
      } finally {
        this.loading = false
      }
    },
  },
})
