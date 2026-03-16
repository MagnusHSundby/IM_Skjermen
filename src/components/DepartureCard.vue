<template>
  <div class="departures" :class="{ 'is-cancelled': departure.cancelled }">
    <div class="lineBox">
      <span class="lineNumber">{{ departure.lineId }}</span>
      <div class="lineInfo">
        <span class="lineName">{{ departure.frontText }}</span>
        <span v-if="departure.cancelled" class="statusBadge cancelled">Innstilt</span>
        <span v-else-if="departure.delayed" class="statusBadge delayed">Forsinket</span>
      </div>
    </div>
    <div class="timeBox">
      <span
        v-if="!departure.cancelled"
        class="realtimeDot"
        :class="{
          delayed: departure.delayed,
          scheduled: !departure.realtime,
        }"
      />
      <span v-if="departure.cancelled" class="departureTime cancelled-time">—</span>
      <span v-else class="departureTime">
        <span v-if="departure.delayed" class="aimedTime">{{ formattedAimedTime }}</span>
        {{ formattedTime }}
      </span>
    </div>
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
