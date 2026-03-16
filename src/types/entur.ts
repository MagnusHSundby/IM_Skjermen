export interface EstimatedCall {
  realtime: boolean
  cancellation: boolean
  aimedArrivalTime: string
  expectedArrivalTime: string
  destinationDisplay: {
    frontText: string
  }
  serviceJourney: {
    journeyPattern: {
      line: {
        id: string
        transportMode: string
      }
    }
  }
}

export interface StopPlace {
  id: string
  name: string
  estimatedCalls: EstimatedCall[]
}

export interface EnturResponse {
  data: {
    stopPlace: StopPlace
  }
}
