"use client"
import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') || '')
    const email = String(formData.get('email') || '')
    const message = String(formData.get('message') || '')

    setLoading(true)
    setStatus(null)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('Thanks! I will get back to you soon.')
      form.reset()
    } catch (err) {
      setStatus('Something went wrong. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label className="block text-sm mb-1" htmlFor="name">Name</label>
        <input id="name" name="name" required className="w-full rounded-md border border-neutral-300 px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className="w-full rounded-md border border-neutral-300 px-3 py-2" />
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="message">Message</label>
        <textarea id="message" name="message" required rows={5} className="w-full rounded-md border border-neutral-300 px-3 py-2" />
      </div>
      <button disabled={loading} className="inline-flex items-center rounded-md bg-black text-white px-4 py-2 disabled:opacity-60">
        {loading ? 'Sending…' : 'Send message'}
      </button>
      {status && <p className="text-sm text-neutral-700">{status}</p>}
    </form>
  )
}

