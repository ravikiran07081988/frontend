import EmptyState from '../components/shared/EmptyState'
import PageWrap from '../components/shared/PageWrap'
import { formatPrice } from '../lib/format'

function OrdersPage({ isAuthenticated, isLoadingOrders, orders }) {
  if (!isAuthenticated) {
    return (
      <PageWrap>
        <EmptyState
          actionLabel="Go To Login"
          actionPath="/auth"
          message="Orders are pulled from the protected `/api/orders` endpoint."
          title="Login required"
        />
      </PageWrap>
    )
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-6 pb-20 pt-6 lg:px-10">
      <section className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Orders</p>
            <h1 className="mt-4 font-serif text-4xl">Track every purchase in one place.</h1>
          </div>
          <p className="text-sm text-slate-400">{orders.length} orders in your timeline</p>
        </div>
        {isLoadingOrders ? <p className="mt-6 text-sm text-slate-400">Refreshing orders from the API...</p> : null}
        <div className="mt-8 grid gap-5">
          {orders.map((order) => (
            <article
              key={order._id}
              className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 transition hover:bg-white/[0.08]"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/45">
                    {order._id.slice(-8).toUpperCase()}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold">{order.status}</h2>
                </div>
                <div className="text-sm text-slate-400">
                  <p>{new Date(order.createdAt).toLocaleDateString()}</p>
                  <p>{formatPrice(order.total)}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {order.items.map((item) => (
                  <span
                    key={`${order._id}-${item.name}-${item.size}`}
                    className="rounded-full border border-white/10 bg-slate-950/40 px-4 py-2 text-sm text-slate-300"
                  >
                    {item.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
          {!orders.length && !isLoadingOrders ? (
            <EmptyState
              message="Place your first order from checkout and it will appear here from MongoDB."
              title="No orders yet"
            />
          ) : null}
        </div>
      </section>
    </main>
  )
}

export default OrdersPage
