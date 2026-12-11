
import { lazy, Suspense } from 'react'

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

const ForgotPassword = lazy(
  () => import('./pages/ForgotPassword')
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

const AccountProfile = lazy(
  () => import('./pages/account/AccountProfile')
)

const AccountAddresses = lazy(
  () => import('./pages/account/AccountAddresses')
)

// Error Page
const NotFound = lazy(
  () => import('./pages/NotFound')
)

export default function App() {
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
                path="forgot-password"
                element={<ForgotPassword />}
              />

              <Route
                path="checkout"
                element={<Checkout />}
              />

              <Route
                path="order-confirmation/:orderId"
                element={<OrderConfirmation />}
              />

              <Route
                path="account"
                element={<AccountLayout />}
              >
                <Route
                  index
                  element={<AccountOverview />}
                />

                <Route
                  path="orders"
                  element={<AccountOrders />}
                />

                <Route
                  path="profile"
                  element={<AccountProfile />}
                />

                <Route
                  path="addresses"
                  element={<AccountAddresses />}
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
