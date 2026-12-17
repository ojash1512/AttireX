export interface CategorySeed {
  name: string
  slug: string
  description: string
  image: string
  isActive: boolean
}

export const categorySeeds: CategorySeed[] = [
  {
    name: 'Shirts',
    slug: 'shirts',
    description:
      'Refined essentials crafted for effortless style, everyday comfort and timeless sophistication.',
    image: '/images/categories/shirts.jpg',
    isActive: true,
  },
  {
    name: 'T-Shirts',
    slug: 't-shirts',
    description:
      'Premium everyday essentials designed for relaxed comfort and modern casual styling.',
    image: '/images/categories/t-shirts.jpg',
    isActive: true,
  },
  {
    name: 'Trousers',
    slug: 'trousers',
    description:
      'Modern tailoring that combines versatile silhouettes, exceptional comfort and refined details.',
    image: '/images/categories/trousers.jpg',
    isActive: true,
  },
  {
    name: 'Outerwear',
    slug: 'outerwear',
    description:
      'Statement layers designed to elevate everyday outfits with contemporary style and functionality.',
    image: '/images/categories/outerwear.jpg',
    isActive: true,
  },
]