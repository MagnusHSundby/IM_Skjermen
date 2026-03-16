<template>
  <div class="departures" :class="{ 'is-cancelled': departure.cancelled }">
    <span class="lineNumber">{{ departure.lineId }}</span>
    <div class="lineInfo">
      <span class="lineName">{{ departure.frontText }}</span>
      <span v-if="departure.cancelled" class="statusBadge cancelled">Innstilt</span>
      <span v-else-if="departure.delayed" class="statusBadge delayed">Forsinket</span>
    </div>
    <div class="timeInfo">
      <span v-if="departure.cancelled" class="departureTime cancelled-time">—</span>
      <template v-else>
        <span v-if="departure.delayed" class="aimedTime">{{ formattedAimedTime }}</span>
        <span class="departureTime">{{ formattedTime }}</span>
      </template>
    </div>
    <span
      class="realtimeDot"
      :class="{ delayed: departure.delayed, scheduled: !departure.realtime }"
      :style="departure.cancelled ? { visibility: 'hidden' } : {}"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Departure } from '@/composables/useDepartures'
import { formatDepartureTime, formatClockTime } from '@/utils/formatTime'

const props = defineProps<{ departure: Departure }>()

const formattedTime = computed(() => formatDepartureTime(props.departure.expectedArrival))
const formattedAimedTime = computed(() => formatClockTime(props.departure.aimedArrival))
</script>
