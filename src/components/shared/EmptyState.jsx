import { Link } from 'react-router-dom'

function EmptyState({ actionLabel, actionPath, message, title }) {
  return (
    <div className="rounded-[1.5rem] border border-dashed border-white/10 bg-white/5 p-10 text-center">
      <h2 className="font-serif text-3xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">{message}</p>
      {actionLabel && actionPath ? (
        <Link
          className="mt-6 inline-block rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
          to={actionPath}
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  )
}

export default EmptyState
