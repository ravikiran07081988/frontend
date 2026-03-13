function Input({ label, onChange, placeholder, type = 'text', value }) {
  return (
    <label className="grid gap-2 text-sm">
      <span className="uppercase tracking-[0.35em] text-white/50">{label}</span>
      <input
        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300"
        onChange={(event) => onChange?.(event.target.value)}
        placeholder={placeholder}
        type={type}
        value={value || ''}
      />
    </label>
  )
}

export default Input
