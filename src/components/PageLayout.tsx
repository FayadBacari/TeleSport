import type { FC, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

// Fond de page et grille responsive : 4, 8 puis 12 colonnes.
export const PageLayout: FC<Props> = ({ children }) => (
  <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
    <div className="max-w-6xl mx-auto grid grid-cols-4 gap-4 md:grid-cols-8 md:gap-6 desktop:grid-cols-12">
      {children}
    </div>
  </div>
)
