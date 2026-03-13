import { useEffect, useState } from 'react'
import EmptyState from '../components/shared/EmptyState'
import Input from '../components/shared/Input'
import PageWrap from '../components/shared/PageWrap'

function ProfilePage({ isAuthenticated, profile, saveProfile }) {
  const [formState, setFormState] = useState(profile)
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  useEffect(() => {
    setFormState(profile)
  }, [profile])

  if (!isAuthenticated) {
    return (
      <PageWrap>
        <EmptyState
          actionLabel="Go To Login"
          actionPath="/auth"
          message="Profile data comes from the protected `/api/auth/me` endpoint, so you need a valid JWT session first."
          title="Login required"
        />
      </PageWrap>
    )
  }

  async function handleSave() {
    setIsSaving(true)
    setSaveError('')

    try {
      await saveProfile(formState)
    } catch (error) {
      setSaveError(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <main className="mx-auto grid w-full max-w-7xl gap-8 px-6 pb-20 pt-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
      <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Profile</p>
        <h1 className="mt-4 font-serif text-4xl">{profile.name}</h1>
        <div className="mt-6 space-y-4 text-sm text-slate-300">
          <p>{profile.email}</p>
          <p>{profile.phone}</p>
          <p>{profile.location}</p>
        </div>
        <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-slate-950/40 p-5">
          <p className="text-xs uppercase tracking-[0.35em] text-white/50">Membership</p>
          <p className="mt-2 text-2xl font-semibold text-amber-300">{profile.membership}</p>
        </div>
      </section>

      <section className="rounded-[2rem] border border-white/10 bg-slate-900/55 p-8 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.4em] text-white/50">Account Details</p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Input label="Full Name" onChange={(value) => setFormState((current) => ({ ...current, name: value }))} placeholder="Avery Morgan" value={formState.name} />
          <Input label="Email Address" onChange={(value) => setFormState((current) => ({ ...current, email: value }))} placeholder="avery@example.com" value={formState.email} />
          <Input label="Phone Number" onChange={(value) => setFormState((current) => ({ ...current, phone: value }))} placeholder="+1 555 555 5555" value={formState.phone} />
          <Input label="Location" onChange={(value) => setFormState((current) => ({ ...current, location: value }))} placeholder="San Francisco, CA" value={formState.location} />
          <Input label="City" onChange={(value) => setFormState((current) => ({ ...current, city: value }))} placeholder="San Francisco" value={formState.city} />
          <Input label="Street Address" onChange={(value) => setFormState((current) => ({ ...current, address: value }))} placeholder="742 Market Street" value={formState.address} />
          <Input label="Postal Code" onChange={(value) => setFormState((current) => ({ ...current, postalCode: value }))} placeholder="94103" value={formState.postalCode} />
        </div>
        {saveError ? <p className="mt-4 text-sm text-rose-300">{saveError}</p> : null}
        <button
          className="mt-8 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 disabled:opacity-50"
          disabled={isSaving}
          onClick={handleSave}
          type="button"
        >
          {isSaving ? 'Saving...' : 'Save Profile'}
        </button>
      </section>
    </main>
  )
}

export default ProfilePage
