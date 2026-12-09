
import { ChevronDown } from 'lucide-react'

import type { Product } from '../../types/product'

interface ProductAccordionProps {
  product: Product
}

export default function ProductAccordion({
  product,
}: ProductAccordionProps) {
  const sections = [
    {
      title: 'Product Details',
      content: product.description,
    },
    {
      title: 'Material & Care',
      content:
        'Refer to the garment care label for washing, drying and ironing instructions. Product-specific material and care information will be added to the catalogue.',
    },
    {
      title: 'Shipping & Delivery',
      content:
        'Our planned shipping policy includes complimentary standard shipping on orders above ₹1,499. Delivery estimates will be provided during checkout.',
    },
    {
      title: 'Returns & Exchanges',
      content:
        'AttireX plans to offer a 14-day return window for eligible unused products with original tags. The final return policy will be available before launch.',
    },
  ]

  return (
    <div className="mt-8 border-t border-neutral-200">

      {sections.map((section, index) => (
        <details
          key={section.title}
          open={index === 0}
          className="group border-b border-neutral-200"
        >

          <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xs font-semibold uppercase tracking-widest">

            {section.title}

            <ChevronDown
              size={17}
              className="transition-transform duration-300 group-open:rotate-180"
            />

          </summary>

          <p className="pb-6 text-sm leading-7 text-brand-muted">
            {section.content}
          </p>

        </details>
      ))}

    </div>
  )
}
