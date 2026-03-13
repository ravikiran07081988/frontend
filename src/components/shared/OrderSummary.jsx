import { Link } from 'react-router-dom'
import { formatPrice } from '../../lib/format'

function OrderSummary({ shipping, subtotal, tax, total }) {
  return (
    <aside className="h-fit rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
      <p className="text-sm uppercase tracking-[0.4em] text-white/50">Summary</p>
      <div className="mt-6 space-y-4 text-sm">
        <div className="flex items-center justify-between text-slate-300">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span>Shipping</span>
          <span>{formatPrice(shipping)}</span>
        </div>
        <div className="flex items-center justify-between text-slate-300">
          <span>Estimated Tax</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
      <Link
        className="mt-8 block rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
        to="/checkout"
      >
        Continue To Checkout
      </Link>
    </aside>
  )
}

export default OrderSummary
