
import { useRef } from 'react'
import { Ruler, X } from 'lucide-react'

import type { ProductCategory } from '../../types/product'

interface SizeGuideProps {
  category: ProductCategory
}

const upperBodySizes = [
  { size: 'S', chest: '36–38', waist: '30–32' },
  { size: 'M', chest: '38–40', waist: '32–34' },
  { size: 'L', chest: '40–42', waist: '34–36' },
  { size: 'XL', chest: '42–44', waist: '36–38' },
  { size: 'XXL', chest: '44–46', waist: '38–40' },
]

const trouserSizes = [
  { size: '28', waist: '28', hip: '35–36' },
  { size: '30', waist: '30', hip: '37–38' },
  { size: '32', waist: '32', hip: '39–40' },
  { size: '34', waist: '34', hip: '41–42' },
  { size: '36', waist: '36', hip: '43–44' },
]

export default function SizeGuide({
  category,
}: SizeGuideProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const isTrousers = category === 'trousers'

  return (
    <>
      <button
        type="button"
        onClick={() =>
          dialogRef.current?.showModal()
        }
        className="flex items-center gap-2 text-xs text-brand-muted underline underline-offset-4 hover:text-brand-black"
      >
        <Ruler size={15} />
        Size Guide
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="size-guide-title"
        className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto bg-brand-ivory p-6 shadow-2xl backdrop:bg-black/60 sm:p-8"
      >

        <div className="flex items-start justify-between">

          <div>

            <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-brand-muted">
              Find Your Perfect Fit
            </p>

            <h2
              id="size-guide-title"
              className="font-display text-3xl"
            >
              Size Guide
            </h2>

          </div>

          <button
            type="button"
            aria-label="Close size guide"
            onClick={() =>
              dialogRef.current?.close()
            }
            className="p-1"
          >
            <X size={23} />
          </button>

        </div>

        <p className="mt-5 text-sm leading-6 text-brand-muted">
          All measurements are in inches.
          Use a measuring tape to determine
          your preferred size.
        </p>

        <div className="mt-6 overflow-x-auto">

          <table className="w-full border-collapse text-center text-sm">

            <thead className="bg-brand-black text-white">

              <tr>
                <th className="p-3">Size</th>

                <th className="p-3">
                  {isTrousers ? 'Waist' : 'Chest'}
                </th>

                <th className="p-3">
                  {isTrousers ? 'Hip' : 'Waist'}
                </th>
              </tr>

            </thead>

            <tbody>

              {isTrousers
                ? trouserSizes.map((item) => (
                    <tr
                      key={item.size}
                      className="border-b border-neutral-200"
                    >
                      <td className="p-3 font-medium">
                        {item.size}
                      </td>
                      <td className="p-3">
                        {item.waist}
                      </td>
                      <td className="p-3">
                        {item.hip}
                      </td>
                    </tr>
                  ))
                : upperBodySizes.map((item) => (
                    <tr
                      key={item.size}
                      className="border-b border-neutral-200"
                    >
                      <td className="p-3 font-medium">
                        {item.size}
                      </td>
                      <td className="p-3">
                        {item.chest}
                      </td>
                      <td className="p-3">
                        {item.waist}
                      </td>
                    </tr>
                  ))}

            </tbody>

          </table>

        </div>

        <div className="mt-6 bg-neutral-100 p-4">

          <h3 className="text-xs font-semibold uppercase tracking-widest">
            Measurement Tip
          </h3>

          <p className="mt-2 text-xs leading-6 text-brand-muted">
            Measure around the fullest part of
            your chest or around your natural waist.
            Keep the measuring tape comfortable
            and parallel to the floor.
          </p>

        </div>

        <p className="mt-4 text-[11px] text-brand-muted">
          Illustrative size chart. Actual garment
          measurements may vary by product.
        </p>

        <button
          type="button"
          onClick={() =>
            dialogRef.current?.close()
          }
          className="mt-6 w-full bg-brand-black py-4 text-xs font-semibold uppercase tracking-widest text-white"
        >
          Close Guide
        </button>

      </dialog>
    </>
  )
}
