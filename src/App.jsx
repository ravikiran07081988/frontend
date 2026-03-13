import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/layout/AppShell'
import { collections, emptyProfile, hero } from './data/siteContent'
import { apiRequest } from './lib/api'
import AuthPage from './pages/AuthPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import HomePage from './pages/HomePage'
import OrdersPage from './pages/OrdersPage'
import ProductPage from './pages/ProductPage'
import ProfilePage from './pages/ProfilePage'

function App() {
  const [authMode, setAuthMode] = useState('login')
  const [authError, setAuthError] = useState('')
  const [isBooting, setIsBooting] = useState(true)
  const [isLoadingOrders, setIsLoadingOrders] = useState(false)
  const [isLoadingProducts, setIsLoadingProducts] = useState(true)
  const [orders, setOrders] = useState([])
  const [products, setProducts] = useState([])
  const [productsError, setProductsError] = useState('')
  const [profile, setProfile] = useState(emptyProfile)
  const [statusMessage, setStatusMessage] = useState('')
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('cartItems')
    return savedCart ? JSON.parse(savedCart) : []
  })

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems))
  }, [cartItems])

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token)
    } else {
      localStorage.removeItem('token')
    }
  }, [token])

  useEffect(() => {
    async function loadProducts() {
      try {
        setProductsError('')
        const data = await apiRequest('/products')
        setProducts(data)
      } catch (error) {
        setProductsError(error.message)
      } finally {
        setIsLoadingProducts(false)
      }
    }

    loadProducts()
  }, [])

  useEffect(() => {
    async function hydrateSession() {
      if (!token) {
        setProfile(emptyProfile)
        setOrders([])
        setAuthError('')
        setIsBooting(false)
        return
      }

      try {
        setAuthError('')
        setIsLoadingOrders(true)
        const [me, myOrders] = await Promise.all([
          apiRequest('/auth/me', { token }),
          apiRequest('/orders', { token }),
        ])
        setProfile(me)
        setOrders(myOrders)
      } catch (error) {
        setToken('')
        setProfile(emptyProfile)
        setOrders([])
        setAuthError(error.message)
      } finally {
        setIsLoadingOrders(false)
        setIsBooting(false)
      }
    }

    hydrateSession()
  }, [token])

  const cartDetails = useMemo(
    () =>
      cartItems
        .map((item) => {
          const product = products.find((candidate) => candidate._id === item.productId)
          if (!product) return null

          return {
            ...item,
            product,
            lineTotal: product.price * item.quantity,
          }
        })
        .filter(Boolean),
    [cartItems, products],
  )

  const cartCount = cartDetails.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartDetails.reduce((sum, item) => sum + item.lineTotal, 0)
  const shipping = cartDetails.length ? 18 : 0
  const tax = Math.round(subtotal * 0.08)
  const grandTotal = subtotal + shipping + tax
  const isAuthenticated = Boolean(token)

  function addToCart(product, selections = {}) {
    const size = selections.size || product.sizes?.[0] || ''
    const color = selections.color || product.colors?.[0] || ''
    const quantity = selections.quantity || 1

    setCartItems((current) => {
      const existingItem = current.find(
        (item) => item.productId === product._id && item.size === size && item.color === color,
      )

      if (existingItem) {
        return current.map((item) =>
          item === existingItem ? { ...item, quantity: item.quantity + quantity } : item,
        )
      }

      return [...current, { productId: product._id, size, color, quantity }]
    })
    setStatusMessage(`${product.name} added to cart`)
  }

  function updateCartItem(productId, size, color, quantity) {
    if (quantity <= 0) {
      removeCartItem(productId, size, color)
      return
    }

    setCartItems((current) =>
      current.map((item) =>
        item.productId === productId && item.size === size && item.color === color
          ? { ...item, quantity }
          : item,
      ),
    )
  }

  function removeCartItem(productId, size, color) {
    setCartItems((current) =>
      current.filter(
        (item) => !(item.productId === productId && item.size === size && item.color === color),
      ),
    )
  }

  async function submitAuth(formState) {
    const path = authMode === 'login' ? '/auth/login' : '/auth/register'
    const payload =
      authMode === 'login'
        ? { email: formState.email, password: formState.password }
        : {
            name: formState.name,
            email: formState.email,
            password: formState.password,
            phone: formState.phone,
          }

    const data = await apiRequest(path, {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    setToken(data.token)
    setProfile(data.user)
    setAuthError('')
    setStatusMessage(data.message)
  }

  async function saveProfile(updates) {
    const user = await apiRequest('/auth/me', {
      method: 'PUT',
      token,
      body: JSON.stringify(updates),
    })
    setProfile(user)
    setStatusMessage('Profile updated')
  }

  async function placeOrder(shippingAddress) {
    const order = await apiRequest('/orders', {
      method: 'POST',
      token,
      body: JSON.stringify({
        items: cartDetails.map((item) => ({
          productId: item.product._id,
          color: item.color,
          size: item.size,
          quantity: item.quantity,
        })),
        paymentMethod: 'card',
        shippingAddress,
      }),
    })

    setOrders((current) => [order, ...current])
    setCartItems([])
    setStatusMessage('Order placed successfully')
  }

  function logout() {
    setToken('')
    setOrders([])
    setProfile(emptyProfile)
    setAuthError('')
    setStatusMessage('Logged out')
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,#1f435f_0%,#08111d_35%,#030712_70%)] text-white">
        <AppShell
          cartCount={cartCount}
          isAuthenticated={isAuthenticated}
          onLogout={logout}
          profile={profile}
          statusMessage={statusMessage}
        >
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  collections={collections}
                  hero={hero}
                  isLoadingProducts={isLoadingProducts}
                  onAddToCart={addToCart}
                  products={products}
                  productsError={productsError}
                />
              }
            />
            <Route
              path="/auth"
              element={
                <AuthPage
                  authError={authError}
                  authMode={authMode}
                  isAuthenticated={isAuthenticated}
                  isBooting={isBooting}
                  onSubmitAuth={submitAuth}
                  setAuthMode={setAuthMode}
                />
              }
            />
            <Route
              path="/product/:productId"
              element={
                <ProductPage
                  isLoadingProducts={isLoadingProducts}
                  onAddToCart={addToCart}
                  products={products}
                />
              }
            />
            <Route
              path="/cart"
              element={
                <CartPage
                  cartDetails={cartDetails}
                  onRemove={removeCartItem}
                  onUpdate={updateCartItem}
                  shipping={shipping}
                  subtotal={subtotal}
                  tax={tax}
                  total={grandTotal}
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <CheckoutPage
                  cartDetails={cartDetails}
                  isAuthenticated={isAuthenticated}
                  onPlaceOrder={placeOrder}
                  profile={profile}
                  shipping={shipping}
                  tax={tax}
                  total={grandTotal}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  isAuthenticated={isAuthenticated}
                  profile={profile}
                  saveProfile={saveProfile}
                />
              }
            />
            <Route
              path="/orders"
              element={
                <OrdersPage
                  isAuthenticated={isAuthenticated}
                  isLoadingOrders={isLoadingOrders}
                  orders={orders}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </div>
    </BrowserRouter>
  )
}

export default App
