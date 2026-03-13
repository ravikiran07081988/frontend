import OrderSummary from '../components/shared/OrderSummary'
import { formatPrice } from '../lib/format'

function CartPage({ cartDetails, onRemove, onUpdate, shipping, subtotal, tax, total }) {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-8 px-6 pb-20 pt-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 backdrop-blur">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Shopping Cart</p>
            <h1 className="mt-4 font-serif text-4xl">Your selected pieces.</h1>
          </div>
          <span className="text-sm text-white/55">{cartDetails.length} line items</span>
        </div>

        <div className="mt-8 space-y-5">
          {cartDetails.length ? (
            cartDetails.map((item) => (
              <article
                key={`${item.productId}-${item.size}-${item.color}`}
                className="grid gap-5 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 md:grid-cols-[130px_1fr_auto]"
              >
                <img
                  className="aspect-square w-full rounded-[1.25rem] object-cover"
                  src={item.product.image}
                  alt={item.product.name}
                />
                <div>
                  <h2 className="text-2xl font-semibold">{item.product.name}</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    {item.product.category} · {item.color} · Size {item.size}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.product.description}</p>
                  <div className="mt-4 flex w-fit items-center rounded-full border border-white/10 bg-white/5">
                    <button
                      className="px-4 py-2 text-lg"
                      onClick={() => onUpdate(item.productId, item.size, item.color, item.quantity - 1)}
                      type="button"
                    >
                      -
                    </button>
                    <span className="min-w-12 text-center">{item.quantity}</span>
                    <button
                      className="px-4 py-2 text-lg"
                      onClick={() => onUpdate(item.productId, item.size, item.color, item.quantity + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <p className="text-xl font-semibold">{formatPrice(item.lineTotal)}</p>
                  <button
                    className="text-sm text-white/55 transition hover:text-rose-300"
                    onClick={() => onRemove(item.productId, item.size, item.color)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/5 p-10 text-center text-slate-400">
              Your cart is empty. Add a few pieces from the API-backed catalog to continue.
            </div>
          )}
        </div>
      </section>

      <OrderSummary shipping={shipping} subtotal={subtotal} tax={tax} total={total} />
    </main>
  )
}

export default CartPage
