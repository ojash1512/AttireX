
import {
  Truck,
  RefreshCw,
  ShieldCheck,
  BadgeCheck,
} from 'lucide-react'

const benefits = [
  {
    icon: Truck,
    title: 'Complimentary Shipping',
    description: 'On orders above ₹1,499',
  },
  {
    icon: RefreshCw,
    title: 'Easy Shopping',
    description: 'Browse and filter the catalogue',
  },
  {
    icon: ShieldCheck,
    title: 'Demo Checkout',
    description: 'No actual payment or shipping',
  },
  {
    icon: BadgeCheck,
    title: 'Premium Quality',
    description: 'Designed with attention to detail',
  },
]

export default function BrandBenefits() {
  return (
    <section className="border-b border-neutral-200 bg-brand-ivory">

      <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-y-10 px-5 py-10 lg:grid-cols-4 lg:px-12">

        {benefits.map((benefit) => {
          const Icon = benefit.icon

          return (
            <div
              key={benefit.title}
              className="flex flex-col items-center gap-3 px-3 text-center lg:flex-row lg:justify-center lg:gap-4 lg:text-left"
            >
              <Icon
                size={30}
                strokeWidth={1.3}
                className="shrink-0"
              />

              <div>
                <h3 className="text-xs font-semibold sm:text-sm">
                  {benefit.title}
                </h3>

                <p className="mt-1 text-[11px] leading-relaxed text-brand-muted sm:text-xs">
                  {benefit.description}
                </p>
              </div>

            </div>
          )
        })}

      </div>

    </section>
  )
}
