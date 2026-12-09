
import { useState, useRef } from 'react'
import type { FormEvent } from 'react'

import { Link, useNavigate } from 'react-router-dom'

import {
  ChevronRight,
  ArrowLeft,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react'

import { products } from '../data/products'
import { indianStates } from '../data/indianStates'

import { useCartStore } from '../store/cartStore'
import { useOrderStore } from '../store/orderStore'

import type {
  ShippingAddress,
  CheckoutErrors,
  DeliveryMethod,
  PaymentMethod,
  Order,
  OrderItem,
} from '../types/order'

import { validateCheckout } from '../utils/checkoutValidation'

import {
  calculateCartTotals,
  getProductQuantity,
} from '../utils/cartCalculations'

import CheckoutInput from '../components/checkout/CheckoutInput'

import DeliveryOptions, {
  EXPRESS_DELIVERY_CHARGE,
} from '../components/checkout/DeliveryOptions'

import PaymentOptions from '../components/checkout/PaymentOptions'
import CheckoutSummary from '../components/checkout/CheckoutSummary'

const initialAddress: ShippingAddress = {
  email: '',
  phone: '',
  firstName: '',
  lastName: '',
  address: '',
  landmark: '',
  city: '',
  state: '',
  pinCode: '',
  country: 'India',
}

export default function Checkout() {
  const navigate = useNavigate()

  const submittingRef = useRef(false)

  const [address, setAddress] =
    useState<ShippingAddress>(initialAddress)

  const [errors, setErrors] =
    useState<CheckoutErrors>({})

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>('standard')

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('cod')

  const [isSubmitting, setIsSubmitting] =
    useState(false)

  const [orderError, setOrderError] =
    useState('')

  const items = useCartStore(
    (state) => state.items
  )

  const couponCode = useCartStore(
    (state) => state.couponCode
  )

  const clearCart = useCartStore(
    (state) => state.clearCart
  )

  const addOrder = useOrderStore(
    (state) => state.addOrder
  )

  const totals = calculateCartTotals(
    items,
    couponCode
  )

  function updateField(
    field: keyof ShippingAddress,
    value: string
  ) {
    setAddress((previous) => ({
      ...previous,
      [field]: value,
    }))

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }))

    setOrderError('')
  }

  function handlePlaceOrder(event: FormEvent) {
    event.preventDefault()

    if (submittingRef.current) return

    setOrderError('')

    // Validate shipping address

    const validationErrors =
      validateCheckout(address)

    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      const firstError =
        Object.keys(validationErrors)[0]

      document.getElementById(firstError)?.focus()

      return
    }

    // Validate current cart

    const currentCart = useCartStore.getState()

    if (currentCart.items.length === 0) {
      setOrderError('Your shopping bag is empty.')
      return
    }

    const orderItems: OrderItem[] = []

    for (const item of currentCart.items) {
      const product = products.find(
        (product) =>
          product.id === item.productId
      )

      if (!product) {
        setOrderError(
          'A product is no longer available. Please review your bag.'
        )
        return
      }

      const validColor = product.colors.some(
        (color) => color.name === item.color
      )

      const validSize = product.sizes.includes(
        item.size
      )

      if (
        !validColor ||
        !validSize ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        getProductQuantity(
          currentCart.items,
          product.id
        ) > product.stock
      ) {
        setOrderError(
          `Please review the available stock and selected variant of ${product.name}.`
        )
        return
      }

      orderItems.push({
        productId: product.id,
        name: product.name,
        slug: product.slug,
        image: product.images[0] ?? '',
        color: item.color,
        size: item.size,
        quantity: item.quantity,
        price: product.price,
      })
    }

    // Calculate final order amount

    const finalTotals = calculateCartTotals(
      currentCart.items,
      currentCart.couponCode
    )

    const shipping =
      deliveryMethod === 'express'
        ? EXPRESS_DELIVERY_CHARGE
        : finalTotals.shipping

    const finalAmount =
      finalTotals.subtotal -
      finalTotals.discount +
      shipping

    submittingRef.current = true
    setIsSubmitting(true)

    try {
      const orderId =
        `AX-${crypto.randomUUID().toUpperCase()}`

      const order: Order = {
        id: orderId,

        createdAt: new Date().toISOString(),

        items: orderItems,

        shippingAddress: {
          ...address,
          email: address.email.trim().toLowerCase(),
          phone: address.phone.trim(),
          firstName: address.firstName.trim(),
          lastName: address.lastName.trim(),
          address: address.address.trim(),
          landmark: address.landmark.trim(),
          city: address.city.trim(),
          pinCode: address.pinCode.trim(),
        },

        deliveryMethod,
        paymentMethod,

        paymentStatus:
          paymentMethod === 'cod'
            ? 'pending'
            : 'simulated',

        status: 'confirmed',

        subtotal: finalTotals.subtotal,
        discount: finalTotals.discount,
        shipping,
        total: finalAmount,

        couponCode: finalTotals.isCouponValid
          ? currentCart.couponCode
          : null,
      }

      addOrder(order)

      clearCart()

      navigate(
        `/order-confirmation/${orderId}`,
        { replace: true }
      )
    } catch {
      setOrderError(
        'Unable to complete your demo order. Please try again.'
      )

      submittingRef.current = false
      setIsSubmitting(false)
    }
  }

  // Empty checkout protection

  if (items.length === 0) {
    return (
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 py-20 text-center">

        <ShoppingBag
          size={65}
          strokeWidth={1.2}
          className="mb-6 text-brand-muted"
        />

        <h1 className="font-display text-4xl">
          Your bag is empty
        </h1>

        <p className="mt-4 text-sm text-brand-muted">
          Add products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="mt-8 bg-brand-black px-8 py-4 text-xs font-semibold uppercase tracking-widest text-white"
        >
          Continue Shopping
        </Link>

      </section>
    )
  }

  return (
    <section className="mx-auto max-w-[1600px] px-5 pb-20 pt-10 sm:px-8 lg:px-12">

      {/* Breadcrumb */}

      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-xs text-brand-muted"
      >

        <Link to="/">Home</Link>

        <ChevronRight size={14} />

        <Link to="/cart">Shopping Bag</Link>

        <ChevronRight size={14} />

        <span
          aria-current="page"
          className="text-brand-black"
        >
          Checkout
        </span>

      </nav>

      {/* Page Heading */}

      <div className="border-b border-neutral-200 pb-8">

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-muted">
          Complete Your Purchase
        </p>

        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl">
          Checkout
        </h1>

        <p className="mt-4 text-sm text-brand-muted">
          Complete your details to place your demo order.
        </p>

      </div>

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_440px] xl:gap-16">

        {/* Checkout Form */}

        <form
          id="checkout-form"
          noValidate
          onSubmit={handlePlaceOrder}
          className="min-w-0 space-y-10"
        >

          {/* Contact Information */}

          <section>

            <h2 className="mb-6 font-display text-2xl">
              Contact Information
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <CheckoutInput
                name="email"
                label="Email Address"
                type="email"
                autoComplete="email"
                value={address.email}
                placeholder="customer@example.com"
                error={errors.email}
                onChange={(value) =>
                  updateField('email', value)
                }
              />

              <CheckoutInput
                name="phone"
                label="Mobile Number"
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                maxLength={10}
                value={address.phone}
                placeholder="10-digit mobile number"
                error={errors.phone}
                onChange={(value) =>
                  updateField(
                    'phone',
                    value.replace(/\D/g, '').slice(0, 10)
                  )
                }
              />

            </div>

          </section>

          {/* Shipping Address */}

          <section className="border-t border-neutral-200 pt-8">

            <h2 className="mb-6 font-display text-2xl">
              Shipping Address
            </h2>

            <div className="grid gap-5 sm:grid-cols-2">

              <CheckoutInput
                name="firstName"
                label="First Name"
                autoComplete="given-name"
                value={address.firstName}
                error={errors.firstName}
                onChange={(value) =>
                  updateField('firstName', value)
                }
              />

              <CheckoutInput
                name="lastName"
                label="Last Name"
                autoComplete="family-name"
                value={address.lastName}
                error={errors.lastName}
                onChange={(value) =>
                  updateField('lastName', value)
                }
              />

              <div className="sm:col-span-2">

                <CheckoutInput
                  name="address"
                  label="Street Address"
                  autoComplete="address-line1"
                  placeholder="House number, building and street"
                  value={address.address}
                  error={errors.address}
                  onChange={(value) =>
                    updateField('address', value)
                  }
                />

              </div>

              <div className="sm:col-span-2">

                <CheckoutInput
                  name="landmark"
                  label="Apartment / Landmark (Optional)"
                  autoComplete="address-line2"
                  required={false}
                  value={address.landmark}
                  onChange={(value) =>
                    updateField('landmark', value)
                  }
                />

              </div>

              <CheckoutInput
                name="city"
                label="City"
                autoComplete="address-level2"
                value={address.city}
                error={errors.city}
                onChange={(value) =>
                  updateField('city', value)
                }
              />

              <CheckoutInput
                name="pinCode"
                label="PIN Code"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={6}
                value={address.pinCode}
                error={errors.pinCode}
                onChange={(value) =>
                  updateField(
                    'pinCode',
                    value.replace(/\D/g, '').slice(0, 6)
                  )
                }
              />

              <div>

                <label
                  htmlFor="state"
                  className="mb-2 block text-xs font-medium"
                >
                  State / Union Territory
                  <span className="ml-1 text-red-700">*</span>
                </label>

                <select
                  id="state"
                  name="state"
                  autoComplete="address-level1"
                  value={address.state}
                  aria-invalid={Boolean(errors.state)}
                  aria-describedby={
                    errors.state ? 'state-error' : undefined
                  }
                  onChange={(event) =>
                    updateField(
                      'state',
                      event.target.value
                    )
                  }
                  className={`w-full border bg-white px-4 py-3.5 text-sm outline-none ${
                    errors.state
                      ? 'border-red-600'
                      : 'border-neutral-300 focus:border-brand-black'
                  }`}
                >

                  <option value="">
                    Select State
                  </option>

                  {indianStates.map((state) => (
                    <option
                      key={state}
                      value={state}
                    >
                      {state}
                    </option>
                  ))}

                </select>

                {errors.state && (
                  <p
                    id="state-error"
                    className="mt-2 text-xs text-red-700"
                  >
                    {errors.state}
                  </p>
                )}

              </div>

              <div>

                <label
                  htmlFor="country"
                  className="mb-2 block text-xs font-medium"
                >
                  Country
                </label>

                <input
                  id="country"
                  value="India"
                  readOnly
                  className="w-full border border-neutral-200 bg-neutral-100 px-4 py-3.5 text-sm text-brand-muted"
                />

              </div>

            </div>

          </section>

          {/* Delivery Options */}

          <section className="border-t border-neutral-200 pt-8">

            <DeliveryOptions
              selected={deliveryMethod}
              onChange={setDeliveryMethod}
              standardShipping={totals.shipping}
            />

          </section>

          {/* Payment Options */}

          <section className="border-t border-neutral-200 pt-8">

            <PaymentOptions
              selected={paymentMethod}
              onChange={setPaymentMethod}
            />

          </section>

          {/* Error Feedback */}

          {orderError && (
            <div
              role="alert"
              className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >

              <AlertCircle
                size={20}
                className="shrink-0"
              />

              {orderError}

            </div>
          )}

          <Link
            to="/cart"
            className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-widest"
          >

            <ArrowLeft size={17} />

            Return to Shopping Bag

          </Link>

        </form>

        {/* Checkout Summary */}

        <div className="lg:sticky lg:top-36">

          <CheckoutSummary
            deliveryMethod={deliveryMethod}
            paymentMethod={paymentMethod}
            isSubmitting={isSubmitting}
          />

        </div>

      </div>

    </section>
  )
}
