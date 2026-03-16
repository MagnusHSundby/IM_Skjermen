import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { EnturResponse, EstimatedCall } from '@/types/entur'

const STOP_ID = 'NSR:StopPlace:6435'
const API_URL = 'https://api.entur.io/journey-planner/v3/graphql'
const FETCH_INTERVAL_MS = 30_000
const RENDER_INTERVAL_MS = 9_000

const SENTRUM_DESTINATIONS = ['Kværnerbyen', 'Ekeberg hageby'] as const
const OTHER_DESTINATIONS = ['Kjelsås stasjon', 'Tåsen'] as const

export interface Departure {
  lineId: string
  frontText: string
  expectedArrival: Date
  realtime: boolean
}

function callToDeparture(call: EstimatedCall): Departure {
  return {
    lineId: call.serviceJourney.journeyPattern.line.id.split(':').pop()!,
    frontText: call.destinationDisplay.frontText,
    expectedArrival: new Date(call.expectedArrivalTime),
    realtime: call.realtime,
  }
}

const GRAPHQL_QUERY = `
  {
    stopPlace(id: "${STOP_ID}") {
      id
      name
      estimatedCalls(timeRange: 72100, numberOfDepartures: 12) {
        realtime
        aimedArrivalTime
        expectedArrivalTime
        destinationDisplay { frontText }
        serviceJourney {
          journeyPattern {
            line { id transportMode }
          }
        }
      }
    }
  }
`

export function useDepartures() {
  const rawCalls = ref<EstimatedCall[]>([])
  const renderTick = ref(0)
  const error = ref<string | null>(null)

  async function fetchDepartures(): Promise<void> {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ET-Client-Name': 'Infoboard-app',
        },
        body: JSON.stringify({ query: GRAPHQL_QUERY }),
      })

      if (!response.ok) throw new Error(`Response ${response.status}`)

      const json: EnturResponse = await response.json()
      rawCalls.value = json.data?.stopPlace?.estimatedCalls ?? []
      error.value = null
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Unknown error'
      console.error('Fetch error:', error.value)
    }
  }

  // Recomputed on each renderTick so displayed times stay fresh
  const sentrum = computed<Departure[]>(() => {
    void renderTick.value
    return rawCalls.value
      .filter((c: EstimatedCall) => SENTRUM_DESTINATIONS.includes(c.destinationDisplay.frontText as typeof SENTRUM_DESTINATIONS[number]))
      .map(callToDeparture)
  })

  const otherWay = computed<Departure[]>(() => {
    void renderTick.value
    return rawCalls.value
      .filter((c: EstimatedCall) => OTHER_DESTINATIONS.includes(c.destinationDisplay.frontText as typeof OTHER_DESTINATIONS[number]))
      .map(callToDeparture)
  })

  let fetchTimer: ReturnType<typeof setInterval>
  let renderTimer: ReturnType<typeof setInterval>

  onMounted(() => {
    fetchDepartures()
    fetchTimer = setInterval(fetchDepartures, FETCH_INTERVAL_MS)
    renderTimer = setInterval(() => { renderTick.value++ }, RENDER_INTERVAL_MS)
  })

  onUnmounted(() => {
    clearInterval(fetchTimer)
    clearInterval(renderTimer)
  })

  return { sentrum, otherWay, error }
}
