import { Link } from 'react-router-dom'
import { formatPrice } from '../../lib/format'

function ProductCard({ onAddToCart, product }) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.06] backdrop-blur">
      <Link to={`/product/${product._id}`} className="block aspect-[4/5] overflow-hidden">
        <img
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
          src={product.image}
          alt={product.name}
        />
      </Link>
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between text-xs uppercase tracking-[0.35em] text-white/45">
          <span>{product.category}</span>
          <span>{product.tag}</span>
        </div>
        <div>
          <h3 className="text-2xl font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">{product.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold">{formatPrice(product.price)}</span>
          <button
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            onClick={() => onAddToCart(product)}
            type="button"
          >
            Quick Add
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
