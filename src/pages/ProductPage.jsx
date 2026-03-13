import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import EmptyState from '../components/shared/EmptyState'
import PageWrap from '../components/shared/PageWrap'
import SelectorGroup from '../components/shared/SelectorGroup'
import { formatPrice } from '../lib/format'

function ProductPage({ isLoadingProducts, onAddToCart, products }) {
  const { productId } = useParams()
  const navigate = useNavigate()
  const product = products.find((item) => item._id === productId)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [galleryIndex, setGalleryIndex] = useState(0)

  useEffect(() => {
    if (!product) return
    setSelectedSize(product.sizes?.[0] || '')
    setSelectedColor(product.colors?.[0] || '')
    setQuantity(1)
    setGalleryIndex(0)
  }, [product])

  if (isLoadingProducts) {
    return (
      <PageWrap>
        <EmptyState message="Loading product details from the API." title="Loading product" />
      </PageWrap>
    )
  }

  if (!product) {
    return (
      <PageWrap>
        <EmptyState
          message="This product could not be found from the current API catalog."
          title="Product missing"
        />
      </PageWrap>
    )
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image]

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-10 px-6 pb-20 pt-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
      <section>
        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.06]">
          <img className="aspect-[4/5] w-full object-cover" src={gallery[galleryIndex]} alt={product.name} />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {gallery.map((image, index) => (
            <button
              key={image}
              className={`overflow-hidden rounded-2xl border ${
                galleryIndex === index ? 'border-amber-300' : 'border-white/10'
              }`}
              onClick={() => setGalleryIndex(index)}
              type="button"
            >
              <img className="aspect-square w-full object-cover" src={image} alt={`${product.name} ${index + 1}`} />
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.45em] text-cyan-300">{product.category}</p>
        <h1 className="mt-4 font-serif text-5xl">{product.name}</h1>
        <div className="mt-4 flex items-center gap-4 text-sm text-slate-300">
          <span>{product.rating} stars</span>
          <span>{product.reviews} reviews</span>
          <span>{product.tag}</span>
        </div>
        <p className="mt-6 text-3xl font-semibold">{formatPrice(product.price)}</p>
        <p className="mt-6 text-base leading-8 text-slate-300">{product.description}</p>

        <div className="mt-8 space-y-6">
          <SelectorGroup
            label="Size"
            onSelect={setSelectedSize}
            options={product.sizes || []}
            selected={selectedSize}
          />
          <SelectorGroup
            label="Color"
            onSelect={setSelectedColor}
            options={product.colors || []}
            selected={selectedColor}
          />
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-white/50">Quantity</p>
            <div className="mt-3 flex w-fit items-center rounded-full border border-white/10 bg-white/5">
              <button
                className="px-4 py-2 text-lg"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                type="button"
              >
                -
              </button>
              <span className="min-w-12 text-center">{quantity}</span>
              <button className="px-4 py-2 text-lg" onClick={() => setQuantity((value) => value + 1)} type="button">
                +
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            onClick={() => onAddToCart(product, { color: selectedColor, quantity, size: selectedSize })}
            type="button"
          >
            Add To Cart
          </button>
          <button
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            onClick={() => {
              onAddToCart(product, { color: selectedColor, quantity, size: selectedSize })
              navigate('/checkout')
            }}
            type="button"
          >
            Buy Now
          </button>
        </div>

        <div className="mt-10 rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
          <p className="text-sm uppercase tracking-[0.35em] text-white/50">Product Notes</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {(product.details || []).map((detail) => (
              <li key={detail} className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-amber-300" />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}

export default ProductPage
