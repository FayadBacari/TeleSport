import type { FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDashboard } from '../hooks/useDashboard'
import {
  ChartCard,
  ErrorMessage,
  Indicators,
  Loading,
  MedalsPieChart,
  PageLayout,
} from '../components'

export const Home: FC = () => {
  const { indicators, pieData, loading, error } = useDashboard()
  const navigate = useNavigate()

  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage message={error} />
  }

  return (
    <PageLayout>
      <h1 className="col-span-full text-2xl font-bold md:text-4xl">
        Historique des Jeux Olympiques - TéléSport
      </h1>

      <div className="col-span-full">
        <p className="text-lg">
          Bienvenue sur la page dédiée à l'historique des Jeux Olympiques.
          Explorez les performances des pays au fil des années.
        </p>
      </div>

      <div className="col-span-full desktop:col-span-4">
        <Indicators indicators={indicators} centered />
      </div>

      <ChartCard>
        <MedalsPieChart
          ids={pieData.ids}
          labels={pieData.labels}
          values={pieData.values}
          onCountryClick={(id) => navigate(`/country/${id}`)}
        />
      </ChartCard>

      <div className="col-span-full text-sm text-gray-400">
        <p>Cliquez sur un pays pour voir ses détails</p>
      </div>
    </PageLayout>
  )
}
