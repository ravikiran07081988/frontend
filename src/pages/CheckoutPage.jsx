import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Input from '../components/shared/Input'
import OrderSummary from '../components/shared/OrderSummary'
import { formatPrice } from '../lib/format'

function CheckoutPage({ cartDetails, isAuthenticated, onPlaceOrder, profile, shipping, tax, total }) {
  const navigate = useNavigate()
  const [formState, setFormState] = useState({
    card: '**** **** **** 2408',
    city: profile.city || '',
    email: profile.email || '',
    name: profile.name || '',
    postalCode: profile.postalCode || '',
    street: profile.address || '',
  })
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setFormState((current) => ({
      ...current,
      city: profile.city || '',
      email: profile.email || '',
      name: profile.name || '',
      postalCode: profile.postalCode || '',
      street: profile.address || '',
    }))
  }, [profile])

  async function handleSubmit(event) {
    event.preventDefault()

    if (!isAuthenticated) {
      navigate('/auth')
      return
    }

    if (!cartDetails.length) return

    setSubmitting(true)
    setSubmitError('')

    try {
      await onPlaceOrder({
        city: formState.city,
        postalCode: formState.postalCode,
        street: formState.street,
      })
      navigate('/orders')
    } catch (error) {
      setSubmitError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-8 px-6 pb-20 pt-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Checkout</p>
        <h1 className="mt-4 font-serif text-4xl">Shipping and payment</h1>
        {!isAuthenticated ? (
          <p className="mt-4 text-sm text-amber-200">Login is required before placing an order.</p>
        ) : null}
        <form className="mt-8 grid gap-5 md:grid-cols-2" onSubmit={handleSubmit}>
          <Input
            label="Full Name"
            onChange={(value) => setFormState((current) => ({ ...current, name: value }))}
            placeholder="Avery Morgan"
            value={formState.name}
          />
          <Input
            label="Email"
            onChange={(value) => setFormState((current) => ({ ...current, email: value }))}
            placeholder="avery@example.com"
            type="email"
            value={formState.email}
          />
          <Input
            label="Street Address"
            onChange={(value) => setFormState((current) => ({ ...current, street: value }))}
            placeholder="742 Market Street"
            value={formState.street}
          />
          <Input
            label="City"
            onChange={(value) => setFormState((current) => ({ ...current, city: value }))}
            placeholder="San Francisco"
            value={formState.city}
          />
          <Input
            label="Postal Code"
            onChange={(value) => setFormState((current) => ({ ...current, postalCode: value }))}
            placeholder="94103"
            value={formState.postalCode}
          />
          <Input
            label="Card Number"
            onChange={(value) => setFormState((current) => ({ ...current, card: value }))}
            placeholder="**** **** **** 2408"
            value={formState.card}
          />
          {submitError ? <p className="md:col-span-2 text-sm text-rose-300">{submitError}</p> : null}
          <button
            className="md:col-span-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!cartDetails.length || submitting}
            type="submit"
          >
            {submitting ? 'Placing order...' : `Place Order · ${formatPrice(total)}`}
          </button>
        </form>
      </section>

      <section className="space-y-6">
        <OrderSummary shipping={shipping} subtotal={total - shipping - tax} tax={tax} total={total} />
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.35em] text-white/50">Order Preview</p>
          <div className="mt-4 space-y-4">
            {cartDetails.map((item) => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-4">
                <img className="h-20 w-20 rounded-2xl object-cover" src={item.product.image} alt={item.product.name} />
                <div className="flex-1">
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-sm text-slate-400">
                    {item.color} · {item.size} · Qty {item.quantity}
                  </p>
                </div>
                <p className="font-semibold">{formatPrice(item.lineTotal)}</p>
              </div>
            ))}
            {!cartDetails.length ? (
              <p className="text-sm text-slate-400">Your cart is empty, so checkout is waiting on product selections.</p>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  )
}

export default CheckoutPage
