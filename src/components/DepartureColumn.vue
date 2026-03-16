<template>
  <div class="column">
    <h3>{{ title }}</h3>
    <div class="departures-list">
      <p v-if="departures.length === 0" class="empty">Laster...</p>
      <DepartureCard
        v-for="(dep, index) in departures"
        :key="index"
        :departure="dep"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import DepartureCard from '@/components/DepartureCard.vue'
import type { Departure } from '@/composables/useDepartures'

defineProps<{
  title: string
  departures: Departure[]
}>()
</script>
