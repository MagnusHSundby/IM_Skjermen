<template>
  <div class="departures">
    <div class="lineBox">
      <span class="lineNumber">{{ departure.lineId }}</span>
      <span class="lineName">{{ departure.frontText }}</span>
    </div>
    <span class="departureTime">
      <span v-if="departure.realtime" class="realtimeDot" />
      {{ formattedTime }}
    </span>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Departure } from '@/composables/useDepartures'
import { formatDepartureTime } from '@/utils/formatTime'

const props = defineProps<{ departure: Departure }>()

const formattedTime = computed(() => formatDepartureTime(props.departure.expectedArrival))
</script>
