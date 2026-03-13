import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Input from '../components/shared/Input'

function AuthPage({ authError, authMode, isAuthenticated, isBooting, onSubmitAuth, setAuthMode }) {
  const navigate = useNavigate()
  const [formState, setFormState] = useState({
    email: '',
    name: '',
    password: '',
    phone: '',
  })
  const [submitting, setSubmitting] = useState(false)
  const [localError, setLocalError] = useState('')

  if (isAuthenticated && !isBooting) {
    return <Navigate replace to="/" />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSubmitting(true)
    setLocalError('')

    try {
      await onSubmitAuth(formState)
      navigate('/')
    } catch (error) {
      setLocalError(error.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="mx-auto grid w-full max-w-6xl gap-8 px-6 pb-20 pt-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
      <section className="rounded-[2rem] border border-white/10 bg-amber-300 p-8 text-slate-950 md:p-10">
        <p className="text-sm uppercase tracking-[0.45em] opacity-70">Members Lounge</p>
        <h1 className="mt-4 font-serif text-5xl leading-tight">
          Sign in for saved looks, faster checkout, and live order updates.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-slate-800/80">
          Registration and login now hit the Express JWT endpoints directly, then store the token
          for protected profile and order requests.
        </p>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 backdrop-blur md:p-10">
        <div className="inline-flex rounded-full border border-white/10 bg-white/5 p-1">
          <button
            className={`rounded-full px-5 py-2 text-sm ${
              authMode === 'login' ? 'bg-white text-slate-950' : 'text-white/70'
            }`}
            onClick={() => setAuthMode('login')}
            type="button"
          >
            Login
          </button>
          <button
            className={`rounded-full px-5 py-2 text-sm ${
              authMode === 'register' ? 'bg-white text-slate-950' : 'text-white/70'
            }`}
            onClick={() => setAuthMode('register')}
            type="button"
          >
            Register
          </button>
        </div>

        <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
          {authMode === 'register' ? (
            <Input
              label="Full Name"
              onChange={(value) => setFormState((current) => ({ ...current, name: value }))}
              placeholder="Jordan Ellis"
              value={formState.name}
            />
          ) : null}
          <Input
            label="Email Address"
            onChange={(value) => setFormState((current) => ({ ...current, email: value }))}
            placeholder="hello@example.com"
            type="email"
            value={formState.email}
          />
          <Input
            label="Password"
            onChange={(value) => setFormState((current) => ({ ...current, password: value }))}
            placeholder="••••••••"
            type="password"
            value={formState.password}
          />
          {authMode === 'register' ? (
            <Input
              label="Phone Number"
              onChange={(value) => setFormState((current) => ({ ...current, phone: value }))}
              placeholder="+1 (555) 555-0199"
              value={formState.phone}
            />
          ) : null}
          {localError || authError ? (
            <p className="text-sm text-rose-300">{localError || authError}</p>
          ) : null}
          <button
            className="mt-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 disabled:opacity-50"
            disabled={submitting}
            type="submit"
          >
            {submitting
              ? 'Working...'
              : authMode === 'login'
                ? 'Login To Account'
                : 'Create Account'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default AuthPage
