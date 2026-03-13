import { Link } from 'react-router-dom'
import ProductCard from '../components/shared/ProductCard'
import EmptyState from '../components/shared/EmptyState'

function HomePage({
  collections,
  hero,
  isLoadingProducts,
  onAddToCart,
  products,
  productsError,
}) {
  const featured = products.filter((product) => product.isFeatured).slice(0, 4)
  const trending = products.slice(0, 4)

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-16 px-6 pb-20 pt-6 lg:px-10">
      <section className="grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.07] p-8 shadow-2xl shadow-black/20 backdrop-blur md:p-12">
          <p className="text-sm uppercase tracking-[0.45em] text-amber-300">{hero.eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">{hero.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#catalog"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Shop Collection
            </a>
            <Link
              to="/orders"
              className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Orders
            </Link>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {collections.map((collection, index) => (
            <article
              key={collection.id}
              className={`rounded-[2rem] border border-white/10 p-6 backdrop-blur ${
                index === 0 ? 'bg-amber-300 text-slate-950' : 'bg-white/[0.07]'
              }`}
            >
              <p className="text-xs uppercase tracking-[0.4em] opacity-70">Edit {index + 1}</p>
              <h2 className="mt-3 font-serif text-3xl">{collection.name}</h2>
              <p className={`mt-3 text-sm ${index === 0 ? 'text-slate-800/80' : 'text-slate-300'}`}>
                {collection.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {productsError ? <EmptyState message={productsError} title="Products failed to load" /> : null}
      {isLoadingProducts ? (
        <EmptyState message="Fetching the product catalog from the API." title="Loading products" />
      ) : null}

      {!isLoadingProducts && !productsError ? (
        <>
          <section className="grid gap-6 md:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product._id} onAddToCart={onAddToCart} product={product} />
            ))}
          </section>

          <section
            id="catalog"
            className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-6 backdrop-blur md:p-8"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Trending Now</p>
                <h2 className="mt-3 font-serif text-4xl">Apparel made to look editorial in motion.</h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-slate-400">
                Product cards and detail pages are now driven by the backend catalog instead of the
                original in-file dummy array.
              </p>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              {trending.map((product) => (
                <Link
                  key={product._id}
                  to={`/product/${product._id}`}
                  className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:bg-white/[0.08]"
                >
                  <div className="aspect-[4/5] overflow-hidden">
                    <img
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      src={product.image}
                      alt={product.name}
                    />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center justify-between text-sm text-slate-300">
                      <span>{product.category}</span>
                      <span>{product.tag}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-semibold">{product.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{product.description}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-lg font-semibold">${product.price}</span>
                      <span className="text-sm text-amber-300">{product.rating} stars</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </main>
  )
}

export default HomePage
