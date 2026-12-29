import type { Country, IndicatorData, PieChartData } from '../types'
import { getTotalEditions, getTotalMedals } from '../utils/stats'
import { useData } from './useData'

interface UseDashboardResult {
  indicators: IndicatorData[]
  pieData: PieChartData
  loading: boolean
  error: string | null
}

const getIndicators = (countries: Country[]): IndicatorData[] => [
  {
    title: 'Pays participants',
    value: countries.length,
    valueClassName: 'text-blue-400',
  },
  {
    title: 'Éditions des JO',
    value: getTotalEditions(countries),
    valueClassName: 'text-green-400',
  },
]

export function useDashboard(): UseDashboardResult {
  const { data: countries, loading } = useData()

  return {
    indicators: getIndicators(countries),
    pieData: {
      ids: countries.map((country) => country.id),
      labels: countries.map((country) => country.name),
      values: countries.map(getTotalMedals),
    },
    loading,
    error:
      !loading && countries.length === 0 ? 'Aucune donnée disponible' : null,
  }
}
