
import type { LucideIcon } from 'lucide-react'

import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

interface AccountStatCardProps {
  title: string
  value: string | number
  description: string
  icon: LucideIcon
  link: string
}

export default function AccountStatCard({
  title,
  value,
  description,
  icon: Icon,
  link,
}: AccountStatCardProps) {
  return (
    <Link
      to={link}
      className="group block border border-neutral-200 bg-white p-5 transition-colors hover:border-brand-black sm:p-6"
    >

      <div className="flex items-center justify-between">

        <div className="flex h-11 w-11 items-center justify-center bg-[#eeeae3]">

          <Icon
            size={22}
            strokeWidth={1.5}
          />

        </div>

        <ArrowUpRight
          size={17}
          className="text-brand-muted transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
        />

      </div>

      <p className="mt-6 break-words font-display text-3xl sm:text-4xl">
        {value}
      </p>

      <h3 className="mt-3 text-sm font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-xs leading-5 text-brand-muted">
        {description}
      </p>

    </Link>
  )
}
