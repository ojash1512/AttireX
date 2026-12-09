
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'

import Home from './pages/Home'
import Shop from './pages/Shop'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'

import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'

import NotFound from './pages/NotFound'
import ProductDetails from './pages/ProductDetails'
import Checkout from './pages/Checkout'
import OrderConfirmation from './pages/OrderConfirmation'

import AccountLayout from './components/account/AccountLayout'

import AccountOverview from './pages/account/AccountOverview'
import AccountOrders from './pages/account/AccountOrders'
import AccountProfile from './pages/account/AccountProfile'
import AccountAddresses from './pages/account/AccountAddresses'

export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route element={<MainLayout />}>

          <Route
            index
            element={<Home />}
          />

          <Route
            path="shop"
            element={<Shop />}
          />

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

          <Route
            path="cart"
            element={<Cart />}
          />

          <Route
            path="wishlist"
            element={<Wishlist />}
          />

          <Route
            path="login"
            element={<Login />}
          />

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

          {/* Customer Account Routes */}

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

    </BrowserRouter>
  )
}
