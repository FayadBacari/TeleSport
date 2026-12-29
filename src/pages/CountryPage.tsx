import type { FC } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCountry } from '../hooks/useCountry'
import {
  ChartCard,
  ErrorMessage,
  Indicators,
  Loading,
  MedalsLineChart,
  PageLayout,
} from '../components'

export const CountryPage: FC = () => {
  const { id } = useParams()
  const { country, indicators, chartData, loading, error } = useCountry(id)

  if (loading) {
    return <Loading />
  }

  if (error || !country) {
    return <ErrorMessage message={error ?? 'Pays introuvable'} />
  }

  return (
    <PageLayout>
      <Link to="/" className="col-span-full justify-self-start text-blue-400 underline">
        ← Retour
      </Link>

      <h1 className="col-span-full text-2xl font-bold md:text-4xl">
        {country.name}
      </h1>

      <div className="col-span-full desktop:col-span-4">
        <Indicators indicators={indicators} />
      </div>

      <ChartCard>
        <MedalsLineChart
          labels={chartData.labels}
          values={chartData.values}
        />
      </ChartCard>

      <div className="col-span-full text-sm text-gray-400">
        <p>Données des 5 dernières éditions des Jeux Olympiques</p>
      </div>
    </PageLayout>
  )
}
