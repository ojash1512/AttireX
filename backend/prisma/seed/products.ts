
export interface ProductColorSeed {
  name: string
  hex: string
}

export interface ProductVariantSeed {
  sku: string
  size: string
  color: string
  colorHex: string
  stock: number
  isActive: boolean
}

export interface ProductSeed {
  sku: string
  name: string
  slug: string
  categorySlug: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  badge?: 'New' | 'Bestseller' | 'Sale'
  isFeatured: boolean
  isNewArrival: boolean
  isActive: boolean
  variants: ProductVariantSeed[]
}

const colors = {
  ivory: { name: 'Ivory', hex: '#F5F0E6' },
  black: { name: 'Black', hex: '#111111' },
  beige: { name: 'Beige', hex: '#D6C7B2' },
  white: { name: 'White', hex: '#FFFFFF' },
  grey: { name: 'Grey', hex: '#808080' },
  charcoal: { name: 'Charcoal', hex: '#444444' },
  brown: { name: 'Brown', hex: '#795548' },
  blue: { name: 'Blue', hex: '#93B5CF' },
  olive: { name: 'Olive', hex: '#70754B' },
  sand: { name: 'Sand', hex: '#C2B280' },
  navy: { name: 'Navy', hex: '#18243D' },
  camel: { name: 'Camel', hex: '#C19A6B' },
}

const clothingSizes = ['S', 'M', 'L', 'XL']
const extendedSizes = ['S', 'M', 'L', 'XL', 'XXL']
const trouserSizes = ['28', '30', '32', '34', '36']

function generateVariants(
  productSku: string,
  productColors: ProductColorSeed[],
  sizes: string[],
  totalStock: number,
): ProductVariantSeed[] {
  const totalVariants = productColors.length * sizes.length

  if (totalVariants === 0) {
    throw new Error(`No variants defined for ${productSku}`)
  }

  const baseStock = Math.floor(totalStock / totalVariants)
  const remainingStock = totalStock % totalVariants

  let variantIndex = 0

  return productColors.flatMap((color) =>
    sizes.map((size) => {
      const stock =
        baseStock + (variantIndex < remainingStock ? 1 : 0)

      variantIndex += 1

      const colorCode = color.name
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, '')

      return {
        sku: `${productSku}-${colorCode}-${size}`,
        size,
        color: color.name,
        colorHex: color.hex,
        stock,
        isActive: true,
      }
    }),
  )
}

export const productSeeds: ProductSeed[] = [
  {
    sku: 'AX001',
    name: 'Classic Linen Shirt',
    slug: 'classic-linen-shirt',
    categorySlug: 'shirts',
    description:
      'A timeless linen shirt designed for breathable comfort, relaxed sophistication and versatile everyday styling.',
    price: 1499,
    originalPrice: 1999,
    images: ['/images/products/classic-linen-shirt-ivory.webp', '/images/products/classic-linen-shirt-black.webp', '/images/products/classic-linen-shirt-beige.webp'],
    badge: 'Bestseller',
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    variants: generateVariants(
      'AX001',
      [colors.ivory, colors.black, colors.beige],
      extendedSizes,
      35,
    ),
  },
  {
    sku: 'AX002',
    name: 'Oversized Cotton Tee',
    slug: 'oversized-cotton-tee',
    categorySlug: 't-shirts',
    description:
      'A contemporary oversized cotton T-shirt featuring a relaxed silhouette and effortless streetwear styling.',
    price: 899,
    originalPrice: 1299,
    images: ['/images/products/oversized-cotton-tee-black.webp', '/images/products/oversized-cotton-tee-white.webp', '/images/products/oversized-cotton-tee-grey.webp'],
    badge: 'New',
    isFeatured: true,
    isNewArrival: true,
    isActive: true,
    variants: generateVariants(
      'AX002',
      [colors.black, colors.white, colors.grey],
      clothingSizes,
      50,
    ),
  },
  {
    sku: 'AX003',
    name: 'Tailored Trousers',
    slug: 'tailored-trousers',
    categorySlug: 'trousers',
    description:
      'Refined tailored trousers combining a structured silhouette with everyday comfort and modern versatility.',
    price: 1799,
    originalPrice: 2299,
    images: ['/images/products/tailored-trousers-beige.webp', '/images/products/tailored-trousers-black.webp', '/images/products/tailored-trousers-charcoal.webp'],
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    variants: generateVariants(
      'AX003',
      [colors.beige, colors.black, colors.charcoal],
      trouserSizes,
      28,
    ),
  },
  {
    sku: 'AX004',
    name: 'Signature Jacket',
    slug: 'signature-jacket',
    categorySlug: 'outerwear',
    description:
      'A statement jacket designed to elevate modern wardrobes with clean detailing and versatile layering.',
    price: 2999,
    originalPrice: 3999,
    images: ['/images/products/signature-jacket-brown.webp', '/images/products/signature-jacket-black.webp'],
    badge: 'Sale',
    isFeatured: true,
    isNewArrival: false,
    isActive: true,
    variants: generateVariants(
      'AX004',
      [colors.brown, colors.black],
      clothingSizes,
      20,
    ),
  },
  {
    sku: 'AX005',
    name: 'Oxford Essential Shirt',
    slug: 'oxford-essential-shirt',
    categorySlug: 'shirts',
    description:
      'A classic Oxford shirt offering a polished appearance for casual occasions and smart everyday dressing.',
    price: 1299,
    images: ['/images/products/oxford-essential-shirt-white.webp', '/images/products/oxford-essential-shirt-blue.webp'],
    badge: 'New',
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    variants: generateVariants(
      'AX005',
      [colors.white, colors.blue],
      clothingSizes,
      30,
    ),
  },
  {
    sku: 'AX006',
    name: 'Relaxed Fit Tee',
    slug: 'relaxed-fit-tee',
    categorySlug: 't-shirts',
    description:
      'An understated relaxed-fit T-shirt designed for comfortable everyday wear and effortless casual outfits.',
    price: 799,
    originalPrice: 999,
    images: ['/images/products/relaxed-fit-tee-black.webp', '/images/products/relaxed-fit-tee-olive.webp'],
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    variants: generateVariants(
      'AX006',
      [colors.black, colors.olive],
      clothingSizes,
      45,
    ),
  },
  {
    sku: 'AX007',
    name: 'Everyday Chinos',
    slug: 'everyday-chinos',
    categorySlug: 'trousers',
    description:
      'Versatile chinos designed for everyday comfort, contemporary styling and smart-casual occasions.',
    price: 1599,
    images: ['/images/products/everyday-chinos-sand.webp', '/images/products/everyday-chinos-navy.webp'],
    badge: 'New',
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    variants: generateVariants(
      'AX007',
      [colors.sand, colors.navy],
      trouserSizes,
      32,
    ),
  },
  {
    sku: 'AX008',
    name: 'Urban Bomber Jacket',
    slug: 'urban-bomber-jacket',
    categorySlug: 'outerwear',
    description:
      'A modern bomber jacket featuring an urban-inspired silhouette and versatile styling for casual layering.',
    price: 2499,
    originalPrice: 3299,
    images: ['/images/products/urban-bomber-jacket-black.webp', '/images/products/urban-bomber-jacket-olive.webp'],
    badge: 'Sale',
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    variants: generateVariants(
      'AX008',
      [colors.black, colors.olive],
      clothingSizes,
      18,
    ),
  },
  {
    sku: 'AX009',
    name: 'Premium Casual Shirt',
    slug: 'premium-casual-shirt',
    categorySlug: 'shirts',
    description:
      'A refined casual shirt that balances contemporary design with comfortable and versatile everyday styling.',
    price: 1699,
    images: ['/images/products/premium-casual-shirt-ivory.webp', '/images/products/premium-casual-shirt-brown.webp'],
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    variants: generateVariants(
      'AX009',
      [colors.ivory, colors.brown],
      clothingSizes,
      25,
    ),
  },
  {
    sku: 'AX010',
    name: 'Essential Crew Neck',
    slug: 'essential-crew-neck',
    categorySlug: 't-shirts',
    description:
      'A minimalist crew-neck T-shirt designed as a dependable wardrobe essential for everyday outfits.',
    price: 699,
    images: ['/images/products/essential-crew-neck-white.webp', '/images/products/essential-crew-neck-black.webp'],
    isFeatured: false,
    isNewArrival: false,
    isActive: true,
    variants: generateVariants(
      'AX010',
      [colors.white, colors.black],
      clothingSizes,
      60,
    ),
  },
  {
    sku: 'AX011',
    name: 'Relaxed Pleated Pants',
    slug: 'relaxed-pleated-pants',
    categorySlug: 'trousers',
    description:
      'Contemporary pleated trousers combining a relaxed silhouette with refined tailoring and versatile styling.',
    price: 1899,
    originalPrice: 2499,
    images: ['/images/products/relaxed-pleated-pants-beige.webp', '/images/products/relaxed-pleated-pants-grey.webp'],
    badge: 'New',
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    variants: generateVariants(
      'AX011',
      [colors.beige, colors.grey],
      trouserSizes,
      22,
    ),
  },
  {
    sku: 'AX012',
    name: 'Heritage Overcoat',
    slug: 'heritage-overcoat',
    categorySlug: 'outerwear',
    description:
      'A sophisticated overcoat inspired by timeless tailoring, designed to complement refined layered outfits.',
    price: 3999,
    originalPrice: 4999,
    images: ['/images/products/heritage-overcoat-camel.webp', '/images/products/heritage-overcoat-black.webp'],
    badge: 'New',
    isFeatured: false,
    isNewArrival: true,
    isActive: true,
    variants: generateVariants(
      'AX012',
      [colors.camel, colors.black],
      clothingSizes,
      15,
    ),
  },
]
