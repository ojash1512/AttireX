
import { Minus, Plus } from 'lucide-react'

interface QuantitySelectorProps {
  quantity: number
  maxQuantity: number
  onChange: (quantity: number) => void
}

export default function QuantitySelector({
  quantity,
  maxQuantity,
  onChange,
}: QuantitySelectorProps) {
  return (
    <div className="inline-flex h-12 items-center border border-neutral-300 bg-white">

      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1 || maxQuantity === 0}
        onClick={() =>
          onChange(Math.max(1, quantity - 1))
        }
        className="flex h-full w-12 items-center justify-center transition-colors hover:bg-neutral-100 disabled:opacity-30"
      >
        <Minus size={17} />
      </button>

      <span
        aria-live="polite"
        className="flex min-w-10 items-center justify-center text-sm font-medium"
      >
        {quantity}
      </span>

      <button
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= maxQuantity}
        onClick={() =>
          onChange(
            Math.min(maxQuantity, quantity + 1)
          )
        }
        className="flex h-full w-12 items-center justify-center transition-colors hover:bg-neutral-100 disabled:opacity-30"
      >
        <Plus size={17} />
      </button>

    </div>
  )
}
