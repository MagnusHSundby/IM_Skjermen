<template>
  <h2>Jakob Kirke</h2>
  <p v-if="error" class="error">Feil: {{ error }}</p>
  <div id="departuresContainer">
    <DepartureColumn title="Retning sentrum" :departures="sentrum" />
    <DepartureColumn title="Den andre retningen" :departures="otherWay" />
  </div>
</template>

<script setup lang="ts">
import DepartureColumn from '@/components/DepartureColumn.vue'
import { useDepartures } from '@/composables/useDepartures'

const { sentrum, otherWay, error } = useDepartures()
</script>
