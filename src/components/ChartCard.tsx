import type { FC, ReactNode } from 'react'

interface Props {
  children: ReactNode
}

export const ChartCard: FC<Props> = ({ children }) => (
  <div className="col-span-full min-w-0 bg-gray-800 p-4 md:p-8 rounded-lg shadow-xl desktop:col-span-8">
    <div className="h-100">{children}</div>
  </div>
)
