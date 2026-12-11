
import { useEffect } from 'react'

import { useLocation } from 'react-router-dom'

import { products } from '../../data/products'

interface PageMetadata {
  title: string
  description: string
  noIndex?: boolean
}

const defaultMetadata: PageMetadata = {
  title: "AttireX | Modern Men's Fashion",
  description:
    "Discover modern men's fashion, premium wardrobe essentials and curated collections at AttireX.",
}

const pageMetadata: Record<string, PageMetadata> = {
  '/': defaultMetadata,

  '/shop': {
    title: 'Shop All Products | AttireX',
    description:
      "Explore our collection of men's shirts, t-shirts, trousers and outerwear.",
  },

  '/new-arrivals': {
    title: 'New Arrivals | AttireX',
    description:
      'Discover the latest additions to the AttireX collection.',
  },

  '/collections': {
    title: 'Explore Collections | AttireX',
    description:
      'Explore thoughtfully curated fashion collections and timeless wardrobe essentials.',
  },

  '/cart': {
    title: 'Shopping Bag | AttireX',
    description:
      'Review the products in your AttireX shopping bag.',
    noIndex: true,
  },

  '/wishlist': {
    title: 'My Wishlist | AttireX',
    description:
      'Explore your saved AttireX favourites.',
    noIndex: true,
  },

  '/checkout': {
    title: 'Checkout | AttireX',
    description:
      'Review delivery information and complete your demo order.',
    noIndex: true,
  },

  '/login': {
    title: 'Sign In | AttireX',
    description:
      'Access your AttireX account experience.',
    noIndex: true,
  },

  '/register': {
    title: 'Create Account | AttireX',
    description:
      'Explore the AttireX customer registration experience.',
    noIndex: true,
  },

  '/forgot-password': {
    title: 'Forgot Password | AttireX',
    description:
      'Explore the AttireX password recovery experience.',
    noIndex: true,
  },

  '/account': {
    title: 'My Account | AttireX',
    description:
      'Manage your AttireX demo customer account.',
    noIndex: true,
  },

  '/account/orders': {
    title: 'My Orders | AttireX',
    description:
      'View your AttireX demo order history.',
    noIndex: true,
  },

  '/account/profile': {
    title: 'My Profile | AttireX',
    description:
      'Manage your demo customer profile.',
    noIndex: true,
  },

  '/account/addresses': {
    title: 'Saved Addresses | AttireX',
    description:
      'Manage your demo delivery addresses.',
    noIndex: true,
  },
}

function getMetadata(
  pathname: string
): PageMetadata {
  const normalizedPath =
    pathname.replace(/\/+$/, '') || '/'

  if (pageMetadata[normalizedPath]) {
    return pageMetadata[normalizedPath]
  }

  if (normalizedPath.startsWith('/product/')) {
    const slug = normalizedPath
      .split('/')
      .pop()

    const product = products.find(
      (item) => item.slug === slug
    )

    if (product) {
      return {
        title: `${product.name} | AttireX`,
        description: product.description,
      }
    }
  }

  if (
    normalizedPath.startsWith(
      '/order-confirmation/'
    )
  ) {
    return {
      title: 'Order Confirmation | AttireX',
      description:
        'Review your AttireX demo order confirmation.',
      noIndex: true,
    }
  }

  return {
    title: 'Page Not Found | AttireX',
    description:
      'The requested AttireX page could not be found.',
    noIndex: true,
  }
}

function updateMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string
) {
  let element = document.querySelector<
    HTMLMetaElement
  >(`meta[${attribute}="${key}"]`)

  if (!element) {
    element = document.createElement('meta')

    element.setAttribute(attribute, key)

    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

export default function SEO() {
  const { pathname } = useLocation()

  useEffect(() => {
    const metadata = getMetadata(pathname)

    document.title = metadata.title

    updateMetaTag(
      'name',
      'description',
      metadata.description
    )

    updateMetaTag(
      'name',
      'robots',
      metadata.noIndex
        ? 'noindex, nofollow'
        : 'index, follow'
    )

    updateMetaTag(
      'property',
      'og:title',
      metadata.title
    )

    updateMetaTag(
      'property',
      'og:description',
      metadata.description
    )

    updateMetaTag(
      'property',
      'og:type',
      'website'
    )

    updateMetaTag(
      'name',
      'twitter:card',
      'summary'
    )

    updateMetaTag(
      'name',
      'twitter:title',
      metadata.title
    )

    updateMetaTag(
      'name',
      'twitter:description',
      metadata.description
    )
  }, [pathname])

  return null
}
