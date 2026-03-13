function SelectorGroup({ label, onSelect, options, selected }) {
  if (!options.length) return null

  return (
    <div>
      <p className="text-sm uppercase tracking-[0.35em] text-white/50">{label}</p>
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((option) => (
          <button
            key={option}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              selected === option
                ? 'border-amber-300 bg-amber-300 text-slate-950'
                : 'border-white/10 bg-white/5 text-white hover:bg-white/10'
            }`}
            onClick={() => onSelect(option)}
            type="button"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  )
}

export default SelectorGroup
