import type { Product } from '../types/product'

type ProductImages = Pick<Product, 'slug' | 'images'>

function colorImageSuffix(slug: string, color: string): string {
  return `/${slug}-${color.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`
}

export function getProductImageForColor(product: ProductImages, color: string): string {
  return product.images.find(image => image.endsWith(colorImageSuffix(product.slug, color)))
    ?? product.images[0] ?? ''
}

export function getProductColorForImage(product: Pick<Product, 'slug' | 'colors'>, image: string): string | undefined {
  return product.colors.find(color => image.endsWith(colorImageSuffix(product.slug, color.name)))?.name
}
