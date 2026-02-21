const MS_IN_DAY = 24 * 60 * 60 * 1000
const INR_FACTOR = 95

export const PRODUCT_CATEGORIES = ['All', 'Shoes', 'Electronics', 'Clothing']

const STATIC_PRODUCTS = [
  {
    id: 'local-101',
    title: 'Velocity Knit Runner',
    price: 2899,
    rating: 4.5,
    image:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80',
    category: 'Shoes',
    description:
      'Lightweight running shoes with breathable knit upper and responsive cushioning.',
    isNew: true,
    createdAt: new Date(Date.now() - 2 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-102',
    title: 'StreetFlex Court Shoes',
    price: 3499,
    rating: 4.3,
    image:
      'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?auto=format&fit=crop&w=900&q=80',
    category: 'Shoes',
    description:
      'Street-ready court silhouette designed for all-day comfort and premium grip.',
    isNew: true,
    createdAt: new Date(Date.now() - 5 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-103',
    title: 'Summit Trail Sneakers',
    price: 4999,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=80',
    category: 'Shoes',
    description:
      'Durable outsole and reinforced upper for trail sessions and weekend escapes.',
    isNew: true,
    createdAt: new Date(Date.now() - 10 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-104',
    title: 'Mono Slip Sneakers',
    price: 1799,
    rating: 4.1,
    image:
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=80',
    category: 'Shoes',
    description:
      'Minimal slip-on sneakers with clean profile, soft insole and flexible sole.',
    isNew: false,
    createdAt: new Date(Date.now() - 20 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-201',
    title: 'Pulse ANC Headphones',
    price: 6999,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    description:
      'Active noise cancellation, rich bass response and 32-hour battery playback.',
    isNew: true,
    createdAt: new Date(Date.now() - 3 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-202',
    title: 'Orbit Smartwatch Pro',
    price: 4999,
    rating: 4.4,
    image:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    description:
      'Smart health tracking, AMOLED display and weather-ready aluminum body.',
    isNew: false,
    createdAt: new Date(Date.now() - 14 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-203',
    title: 'ZenBeam Desk Lamp',
    price: 999,
    rating: 4.2,
    image:
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    description:
      'Adjustable color temperature desk lamp with touch controls and USB charging.',
    isNew: true,
    createdAt: new Date(Date.now() - 7 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-204',
    title: 'Nova Portable Speaker',
    price: 2299,
    rating: 4.3,
    image:
      'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=900&q=80',
    category: 'Electronics',
    description:
      'Compact speaker with deep punchy audio, IPX6 splash resistance and Bluetooth 5.',
    isNew: false,
    createdAt: new Date(Date.now() - 18 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-301',
    title: 'CloudSoft Overshirt',
    price: 1899,
    rating: 4.2,
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
    category: 'Clothing',
    description:
      'Relaxed fit overshirt crafted from brushed cotton for layered everyday wear.',
    isNew: true,
    createdAt: new Date(Date.now() - 4 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-302',
    title: 'Urban Cargo Trousers',
    price: 2399,
    rating: 4.4,
    image:
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80',
    category: 'Clothing',
    description:
      'Tapered cargo trousers with stretch fabric, utility pockets and clean detailing.',
    isNew: true,
    createdAt: new Date(Date.now() - 8 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-303',
    title: 'Aero Dry-Fit Tee',
    price: 899,
    rating: 4.1,
    image:
      'https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=900&q=80',
    category: 'Clothing',
    description:
      'Moisture-wicking performance tee with breathable weave and athletic silhouette.',
    isNew: true,
    createdAt: new Date(Date.now() - 13 * MS_IN_DAY).toISOString(),
  },
  {
    id: 'local-304',
    title: 'Edge Bomber Jacket',
    price: 4599,
    rating: 4.6,
    image:
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=80',
    category: 'Clothing',
    description:
      'Wind-resistant bomber jacket with structured collar and minimal matte finish.',
    isNew: false,
    createdAt: new Date(Date.now() - 25 * MS_IN_DAY).toISOString(),
  },
]

const mapApiCategory = (category = '', title = '') => {
  const normalized = `${category} ${title}`.toLowerCase()

  if (
    normalized.includes('shoe') ||
    normalized.includes('sneaker') ||
    normalized.includes('runner')
  ) {
    return 'Shoes'
  }

  if (
    normalized.includes('elect') ||
    normalized.includes('phone') ||
    normalized.includes('watch') ||
    normalized.includes('headphone') ||
    normalized.includes('computer')
  ) {
    return 'Electronics'
  }

  return 'Clothing'
}

const normalizeApiProduct = (product, index) => ({
  id: `api-${product.id}`,
  title: product.title,
  price: Math.round(Number(product.price || 0) * INR_FACTOR),
  rating: Number((product?.rating?.rate ?? 4).toFixed(1)),
  image: product.image,
  category: mapApiCategory(product.category, product.title),
  description: product.description,
  isNew: index < 6,
  createdAt: new Date(Date.now() - (index + 1) * MS_IN_DAY).toISOString(),
})

const ensureCategoryCoverage = (products) => {
  const minimumPerCategory = 3
  const categoryCounts = products.reduce((acc, product) => {
    acc[product.category] = (acc[product.category] || 0) + 1
    return acc
  }, {})

  const fillers = PRODUCT_CATEGORIES.filter((category) => category !== 'All').flatMap(
    (category) => {
      const missing = Math.max(0, minimumPerCategory - (categoryCounts[category] || 0))
      return STATIC_PRODUCTS.filter((item) => item.category === category).slice(0, missing)
    },
  )

  return [...products, ...fillers]
}

let catalogCache = null

export const getFallbackProducts = () => STATIC_PRODUCTS

export const fetchProducts = async ({ force = false } = {}) => {
  if (catalogCache && !force) {
    return catalogCache
  }

  try {
    const response = await fetch('https://fakestoreapi.com/products')

    if (!response.ok) {
      throw new Error('Failed to fetch products')
    }

    const apiProducts = await response.json()
    const normalizedProducts = apiProducts.map((product, index) =>
      normalizeApiProduct(product, index),
    )

    catalogCache = ensureCategoryCoverage(normalizedProducts)
    return catalogCache
  } catch {
    catalogCache = STATIC_PRODUCTS
    return STATIC_PRODUCTS
  }
}
