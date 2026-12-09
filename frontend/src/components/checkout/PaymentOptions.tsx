
import { Banknote, CreditCard, Info } from 'lucide-react'

import type { PaymentMethod } from '../../types/order'

interface PaymentOptionsProps {
  selected: PaymentMethod
  onChange: (method: PaymentMethod) => void
}

export default function PaymentOptions({
  selected,
  onChange,
}: PaymentOptionsProps) {
  return (
    <fieldset>

      <legend className="mb-5 font-display text-2xl">
        Payment Method
      </legend>

      <div className="space-y-3">

        <label
          className={`flex cursor-pointer items-center gap-4 border bg-white p-5 ${
            selected === 'cod'
              ? 'border-brand-black'
              : 'border-neutral-200'
          }`}
        >

          <input
            type="radio"
            name="payment"
            value="cod"
            checked={selected === 'cod'}
            onChange={() => onChange('cod')}
            className="accent-black"
          />

          <Banknote size={24} />

          <div>

            <p className="text-sm font-medium">
              Cash on Delivery
            </p>

            <p className="mt-1 text-xs text-brand-muted">
              Simulate paying when your order arrives.
            </p>

          </div>

        </label>

        <label
          className={`flex cursor-pointer items-center gap-4 border bg-white p-5 ${
            selected === 'online'
              ? 'border-brand-black'
              : 'border-neutral-200'
          }`}
        >

          <input
            type="radio"
            name="payment"
            value="online"
            checked={selected === 'online'}
            onChange={() => onChange('online')}
            className="accent-black"
          />

          <CreditCard size={24} />

          <div>

            <p className="text-sm font-medium">
              Online Payment — Demo
            </p>

            <p className="mt-1 text-xs text-brand-muted">
              Simulate an online payment.
            </p>

          </div>

        </label>

      </div>

      <div className="mt-4 flex items-start gap-3 bg-neutral-100 p-4">

        <Info size={18} className="shrink-0" />

        <p className="text-xs leading-6 text-brand-muted">
          This is a demonstration checkout.
          No real payment will be collected.
          Razorpay integration will be added
          during backend development.
        </p>

      </div>

    </fieldset>
  )
}
