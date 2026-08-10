'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'

export default function RegisterInterestForm(
  { eventId, eventStatus }: { eventId: string; eventStatus?: string }
) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (eventStatus === 'cancelled') return
    const supabase = createClient()
    // Insert registration into the database
    await supabase
      .from('registrations')
      .insert({ event_id: eventId, name, email })
    setSubmitted(true)
  }

  if (submitted) {
    return <p className="text-green-600">Thanks for registering!</p>
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 text-gray-600">
      <input type="text" placeholder="Your name" value={name}
        onChange={(e) => setName(e.target.value)} required
        className="border rounded text-gray-600 px-3 py-2 w-full" />
      <input type="email" placeholder="Your email" value={email}
        onChange={(e) => setEmail(e.target.value)} required
        className="border rounded text-gray-600 px-3 py-2 w-full" />
      <button type="submit"
        disabled={eventStatus === 'cancelled'}
        className={`px-4 py-2 rounded ${eventStatus === 'cancelled' ? 'bg-gray-400 text-white cursor-not-allowed' : 'bg-blue-600 text-white'}`}>
        {eventStatus === 'cancelled' ? 'Registration Closed' : 'Register Interest'}
      </button>
    </form>
  )
}