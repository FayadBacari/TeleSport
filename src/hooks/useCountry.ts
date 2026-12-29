import type { Country, IndicatorData, LineChartData } from '../types'
import { getTotalAthletes, getTotalMedals } from '../utils/stats'
import { useData } from './useData'

interface UseCountryResult {
  country: Country | null
  indicators: IndicatorData[]
  chartData: LineChartData
  loading: boolean
  error: string | null
}

const getError = (country: Country | null): string | null => {
  if (!country) {
    return 'Pays introuvable'
  }
  if (country.participations.length === 0) {
    return 'Aucune donnée disponible pour ce pays'
  }
  return null
}

const getIndicators = (country: Country): IndicatorData[] => [
  {
    title: 'Participations',
    value: country.participations.length,
    valueClassName: 'text-blue-400',
  },
  {
    title: 'Total médailles',
    value: getTotalMedals(country),
    valueClassName: 'text-yellow-400',
  },
  {
    title: 'Total athlètes',
    value: getTotalAthletes(country),
    valueClassName: 'text-green-400',
  },
]

export function useCountry(id: string | undefined): UseCountryResult {
  const { data: countries, loading } = useData()
  const country = countries.find((c) => c.id === Number(id)) ?? null
  const participations = country?.participations ?? []

  return {
    country,
    indicators: country ? getIndicators(country) : [],
    chartData: {
      labels: participations.map((p) => p.year.toString()),
      values: participations.map((p) => p.medalsCount),
    },
    loading,
    // Pas d'erreur tant que les données ne sont pas arrivées.
    error: loading ? null : getError(country),
  }
}
