export interface Participation {
  id: number
  year: number
  city: string
  medalsCount: number
  athleteCount: number
}

export interface Country {
  id: number
  name: string
  participations: Participation[]
}

export interface IndicatorData {
  title: string
  value: number
  valueClassName: string
}

export interface LineChartData {
  labels: string[]
  values: number[]
}

export interface PieChartData extends LineChartData {
  ids: number[]
}
