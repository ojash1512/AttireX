
import { lazy, Suspense, useEffect, useState } from 'react'
import { loadCatalogue } from './services/catalogue'
import { useAuthStore } from './store/authStore'
import RequireAuth from './components/auth/RequireAuth'

import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import ErrorBoundary from './components/common/ErrorBoundary'
import PageLoader from './components/common/PageLoader'

// Homepage: eagerly loaded
import Home from './pages/Home'

// Product Catalogue
const Shop = lazy(() => import('./pages/Shop'))

const ProductDetails = lazy(
  () => import('./pages/ProductDetails')
)

// Shopping
const Cart = lazy(() => import('./pages/Cart'))

const Wishlist = lazy(
  () => import('./pages/Wishlist')
)

// Authentication
const Login = lazy(() => import('./pages/Login'))

const Register = lazy(
  () => import('./pages/Register')
)


// Checkout
const Checkout = lazy(
  () => import('./pages/Checkout')
)

const OrderConfirmation = lazy(
  () => import('./pages/OrderConfirmation')
)

// Customer Account
const AccountLayout = lazy(
  () => import('./components/account/AccountLayout')
)

const AccountOverview = lazy(
  () => import('./pages/account/AccountOverview')
)

const AccountOrders = lazy(
  () => import('./pages/account/AccountOrders')
)



// Error Page
const NotFound = lazy(
  () => import('./pages/NotFound')
)

let boot: Promise<unknown> | undefined
export default function App() {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  useEffect(() => {
    boot ??= Promise.all([loadCatalogue(), useAuthStore.getState().restore()])
    boot.then(() => setStatus('ready'), () => setStatus('error'))
  }, [])
  if (status === 'loading') return <PageLoader />
  if (status === 'error') return <main className="min-h-screen grid place-content-center gap-4 px-6 text-center"><h1 className="text-3xl font-display">Unable to load AttireX</h1><p>Please try again in a moment.</p><button className="bg-black text-white px-6 py-3" onClick={() => window.location.reload()}>Retry</button></main>
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<MainLayout />}>

              <Route index element={<Home />} />

              <Route path="shop" element={<Shop />} />

              <Route
                path="new-arrivals"
                element={<Shop />}
              />

              <Route
                path="collections"
                element={<Shop />}
              />

              <Route
                path="product/:slug"
                element={<ProductDetails />}
              />

              <Route path="cart" element={<Cart />} />

              <Route
                path="wishlist"
                element={<Wishlist />}
              />

              <Route path="login" element={<Login />} />

              <Route
                path="register"
                element={<Register />}
              />

              <Route
                path="checkout"
                element={<RequireAuth><Checkout /></RequireAuth>}
              />

              <Route
                path="order-confirmation/:orderId"
                element={<RequireAuth><OrderConfirmation /></RequireAuth>}
              />

              <Route
                path="account"
                element={<RequireAuth><AccountLayout /></RequireAuth>}
              >
                <Route
                  index
                  element={<AccountOverview />}
                />

                <Route
                  path="orders"
                  element={<AccountOrders />}
                />
              </Route>

              <Route
                path="*"
                element={<NotFound />}
              />

            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ErrorBoundary>
  )
}
