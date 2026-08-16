import React, { useEffect, useState } from 'react'

export default function App() {
  const [profiles, setProfiles] = useState([])
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  useEffect(() => {
    fetch('/api/profiles')
      .then(r => r.json())
      .then(setProfiles)
      .catch(console.error)
  }, [])

  async function handleSignup(e) {
    e.preventDefault()
    await fetch('/api/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    // simple refresh
    const res = await fetch('/api/profiles')
    setProfiles(await res.json())
  }

  return (
    <div className="app">
      <h1>Love — Starter</h1>
      <section className="signup">
        <h2>Quick signup</h2>
        <form onSubmit={handleSignup}>
          <input placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          <input placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          <button type="submit">Sign up</button>
        </form>
      </section>

      <section className="profiles">
        <h2>Profiles</h2>
        <div className="list">
          {profiles.map(p => (
            <div className="card" key={p.id}>
              <strong>{p.name}</strong>
              <div>{p.age || '—'} — {p.city || 'Unknown'}</div>
              <p>{p.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
