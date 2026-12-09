
import { Truck, Zap } from 'lucide-react'

import type { DeliveryMethod } from '../../types/order'

import { formatPrice } from '../../utils/formatters'

export const EXPRESS_DELIVERY_CHARGE = 199

interface DeliveryOptionsProps {
  selected: DeliveryMethod
  onChange: (method: DeliveryMethod) => void
  standardShipping: number
}

export default function DeliveryOptions({
  selected,
  onChange,
  standardShipping,
}: DeliveryOptionsProps) {
  const options = [
    {
      id: 'standard' as const,
      title: 'Standard Delivery',
      description: 'Estimated 4–7 business days',
      price: standardShipping,
      icon: Truck,
    },
    {
      id: 'express' as const,
      title: 'Express Delivery',
      description: 'Estimated 1–3 business days',
      price: EXPRESS_DELIVERY_CHARGE,
      icon: Zap,
    },
  ]

  return (
    <fieldset className="space-y-3">

      <legend className="mb-5 font-display text-2xl">
        Delivery Method
      </legend>

      {options.map((option) => {
        const Icon = option.icon

        return (
          <label
            key={option.id}
            className={`flex cursor-pointer items-center gap-4 border bg-white p-4 transition-colors ${
              selected === option.id
                ? 'border-brand-black'
                : 'border-neutral-200'
            }`}
          >

            <input
              type="radio"
              name="delivery"
              value={option.id}
              checked={selected === option.id}
              onChange={() => onChange(option.id)}
              className="accent-black"
            />

            <Icon size={22} className="shrink-0" />

            <div className="flex-1">

              <p className="text-sm font-medium">
                {option.title}
              </p>

              <p className="mt-1 text-xs text-brand-muted">
                {option.description}
              </p>

            </div>

            <span className="text-sm font-semibold">
              {option.price === 0
                ? 'FREE'
                : formatPrice(option.price)}
            </span>

          </label>
        )
      })}

      <p className="text-xs text-brand-muted">
        Illustrative delivery estimates for demo orders.
      </p>

    </fieldset>
  )
}
