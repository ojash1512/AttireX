
import { useEffect, useState } from 'react'

import {
  Link,
  useParams,
} from 'react-router-dom'

import {
  ChevronRight,
  ArrowLeft,
  PackageSearch,
} from 'lucide-react'

import { products } from '../data/products'
import { categories } from '../data/categories'
import { getProductImageForColor, getProductColorForImage } from '../utils/productImages'

import ProductGallery from '../components/product/ProductGallery'
import ProductInformation from '../components/product/ProductInformation'
import RelatedProducts from '../components/product/RelatedProducts'

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>()
  const [selection, setSelection] = useState<{ productId: string; color: string; image: string } | null>(null)

  const product = products.find(
    (item) => item.slug === slug
  )

  const category = categories.find(
    (item) => item.slug === product?.category
  )

  useEffect(() => {
    document.title = product
      ? `${product.name} | AttireX`
      : 'Product Not Found | AttireX'

    return () => {
      document.title = "AttireX | Men's Fashion"
    }
  }, [product])

  // Invalid Product URL
  if (!product) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-20 text-center">

        <div className="mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-neutral-100">

          <PackageSearch
            size={44}
            strokeWidth={1.2}
            className="text-brand-muted"
          />

        </div>

        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-brand-muted">
          Product Unavailable
        </p>

        <h1 className="font-display text-4xl sm:text-5xl">
          Product Not Found
        </h1>

        <p className="mt-5 max-w-md text-sm leading-7 text-brand-muted">
          The product you are looking for may
          have been removed or the link may
          be incorrect.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-3 bg-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white"
        >

          <ArrowLeft size={17} />

          Continue Shopping

        </Link>

      </section>
    )
  }

  const currentSelection = selection?.productId === product.id ? selection : null
  const selectedColor = currentSelection?.color
    ?? getProductColorForImage(product, product.images[0] ?? '')
    ?? product.colors[0]?.name ?? ''
  const activeImage = currentSelection?.image ?? getProductImageForColor(product, selectedColor)

  function selectColor(color: string) {
    if (!product) return
    setSelection({ productId: product.id, color, image: getProductImageForColor(product, color) })
  }

  function selectImage(image: string) {
    if (!product) return
    setSelection({ productId: product.id, color: getProductColorForImage(product, image) ?? selectedColor, image })
  }

  return (
    <>

      <section className="mx-auto max-w-[1600px] px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pb-24">

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs text-brand-muted"
        >

          <Link
            to="/"
            className="hover:text-brand-black"
          >
            Home
          </Link>

          <ChevronRight size={14} />

          <Link
            to="/shop"
            className="hover:text-brand-black"
          >
            Shop
          </Link>

          {category && (
            <>
              <ChevronRight size={14} />

              <Link
                to={`/shop?category=${category.slug}`}
                className="hover:text-brand-black"
              >
                {category.name}
              </Link>
            </>
          )}

          <ChevronRight size={14} />

          <span
            aria-current="page"
            className="text-brand-black"
          >
            {product.name}
          </span>

        </nav>

        {/* Main Product Layout */}
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-24">

          {/* Left: Product Gallery */}
          <div className="min-w-0 lg:sticky lg:top-36">

            <ProductGallery
              key={product.id}
              images={product.images}
              productName={product.name}
              activeImage={activeImage}
              onImageChange={selectImage}
            />

          </div>

          {/* Right: Product Information */}
          <div className="min-w-0 lg:py-4">

            <ProductInformation
              key={product.id}
              product={product}
              selectedColor={selectedColor}
              onColorChange={selectColor}
            />

          </div>

        </div>

      </section>

      {/* Related Products */}
      <RelatedProducts product={product} />

    </>
  )
}
