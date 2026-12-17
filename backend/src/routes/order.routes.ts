import { randomUUID } from 'node:crypto'
import { Router } from 'express'
import { z } from 'zod'
import { Prisma } from '@prisma/client'
import { prisma } from '../config/database.js'
import { authenticate } from '../middleware/auth.middleware.js'
import { ApiError } from '../utils/ApiError.js'
import { ApiResponse } from '../utils/ApiResponse.js'

const addressSchema = z.object({
  email: z.string().trim().email().max(254),
  phone: z.string().trim().regex(/^[6-9]\d{9}$/),
  firstName: z.string().trim().min(1).max(100),
  lastName: z.string().trim().min(1).max(100),
  address: z.string().trim().min(5).max(300),
  landmark: z.string().trim().max(200),
  city: z.string().trim().min(1).max(100),
  state: z.string().trim().min(1).max(100),
  pinCode: z.string().trim().regex(/^[1-9]\d{5}$/),
  country: z.literal('India'),
}).strict()

const orderSchema = z.object({
  items: z.array(z.object({
    productId: z.string().min(1).max(100),
    color: z.string().min(1).max(100),
    size: z.string().min(1).max(30),
    quantity: z.number().int().min(1).max(100),
  }).strict()).min(1).max(100),
  shippingAddress: addressSchema,
  deliveryMethod: z.enum(['standard', 'express']),
  paymentMethod: z.literal('cod'),
  couponCode: z.string().max(30).nullable(),
  requestId: z.string().uuid(),
}).strict()

const includeItems = { items: true } as const
type OrderRecord = Prisma.OrderGetPayload<{ include: typeof includeItems }>
function serialize(order: OrderRecord) {
  return {
    id: order.orderNumber,
    createdAt: order.createdAt.toISOString(),
    items: order.items.map(item => ({
      productId: item.productSlug,
      name: item.productName,
      slug: item.productSlug,
      image: item.productImage ?? '',
      color: item.color,
      size: item.size,
      quantity: item.quantity,
      price: Number(item.price),
    })),
    shippingAddress: order.shippingAddress,
    deliveryMethod: order.deliveryMethod === 'EXPRESS' ? 'express' : 'standard',
    paymentMethod: 'cod',
    paymentStatus: 'pending',
    status: 'confirmed',
    subtotal: Number(order.subtotal),
    discount: Number(order.discount),
    shipping: Number(order.shipping),
    total: Number(order.total),
    couponCode: order.couponCode,
  }
}

const router = Router()
router.use(authenticate)
router.use((_req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})

router.get('/', async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user!.id },
    include: includeItems,
    orderBy: { createdAt: 'desc' },
  })
  res.json(new ApiResponse(200, orders.map(serialize)))
})

router.post('/', async (req, res) => {
  const result = orderSchema.safeParse(req.body)
  if (!result.success) throw new ApiError(400, 'Invalid order details')
  const input = result.data
  const userId = req.user!.id
  const number = 'AX-' + input.requestId.toUpperCase()
  const previous = await prisma.order.findUnique({ where: { orderNumber: number }, include: includeItems })
  if (previous) {
    if (previous.userId !== userId) throw new ApiError(409, 'Order identifier conflict')
    res.json(new ApiResponse(200, serialize(previous)))
    return
  }

  // A transaction prevents partial orders and overselling.
  const order = await prisma.$transaction(async tx => {
    const lines: Prisma.OrderItemCreateWithoutOrderInput[] = []
    let subtotal = 0
    const seen = new Set<string>()
    for (const item of input.items) {
      const variant = await tx.productVariant.findFirst({
        where: { color: item.color, size: item.size, isActive: true,
          product: { sku: item.productId, isActive: true, category: { isActive: true } } },
        include: { product: true },
      })
      if (!variant || seen.has(variant.id)) throw new ApiError(400, 'Invalid or duplicate product variant')
      seen.add(variant.id)
      const updated = await tx.productVariant.updateMany({
        where: { id: variant.id, stock: { gte: item.quantity }, isActive: true },
        data: { stock: { decrement: item.quantity } },
      })
      if (updated.count !== 1) throw new ApiError(409, 'Insufficient stock for ' + variant.product.name)
      const price = Number(variant.product.price)
      subtotal += Math.round(price * 100) * item.quantity
      lines.push({
        productName: variant.product.name, productSlug: variant.product.slug,
        productImage: variant.product.images.find(image => image.endsWith(
          `/${variant.product.slug}-${variant.color.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}.webp`
        )) ?? variant.product.images[0], sku: variant.sku,
        color: variant.color, size: variant.size, quantity: item.quantity, price,
        variant: { connect: { id: variant.id } },
      })
    }
    let discount = 0
    const coupon = input.couponCode
    if (coupon === 'ATTIREX10') discount = Math.round(subtotal / 1000) * 100
    else if (coupon === 'WELCOME15' && subtotal >= 199900) discount = Math.round(subtotal * .15 / 100) * 100
    else if (coupon === 'SAVE200' && subtotal >= 249900) discount = 20000
    else if (coupon !== null) throw new ApiError(400, 'Coupon is not valid for this order')
    discount = Math.min(discount, subtotal)
    const shipping = input.deliveryMethod === 'express' ? 19900 : subtotal > 149900 ? 0 : 9900
    return tx.order.create({
      data: {
        orderNumber: number, userId,
        status: 'CONFIRMED', paymentMethod: 'COD', paymentStatus: 'PENDING',
        deliveryMethod: input.deliveryMethod === 'express' ? 'EXPRESS' : 'STANDARD',
        subtotal: subtotal / 100, discount: discount / 100,
        shipping: shipping / 100, total: (subtotal - discount + shipping) / 100,
        couponCode: coupon, shippingAddress: input.shippingAddress,
        items: { create: lines },
      },
      include: includeItems,
    })
  })
  res.status(201).json(new ApiResponse(201, serialize(order), 'Demo order placed'))
})

export default router
