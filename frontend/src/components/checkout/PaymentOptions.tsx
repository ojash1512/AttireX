import { Banknote } from 'lucide-react'
import type { PaymentMethod } from '../../types/order'

export default function PaymentOptions({ selected, onChange }: {
  selected: PaymentMethod
  onChange: (method: PaymentMethod) => void
}) {
  return <fieldset>
    <legend className="mb-5 font-display text-2xl">Payment Method</legend>
    <label className="flex items-center gap-4 border border-brand-black bg-white p-5">
      <input type="radio" name="payment" value="cod" checked={selected === 'cod'} onChange={() => onChange('cod')} />
      <Banknote size={24} />
      <div><p className="text-sm font-medium">Cash on Delivery (Demo)</p><p className="mt-1 text-xs text-brand-muted">Academic demonstration only. No real payment or shipping.</p></div>
    </label>
  </fieldset>
}
