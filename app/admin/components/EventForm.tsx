'use client'

import { useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

// Talentbank's event taxonomy for dropdown menus
const CATEGORIES = ['Meet Employers', 'Networking', 'Get Mentored', 'Learn Skills', 'Other']
const AUDIENCES = ['Everyone', 'For Candidates', 'For Employers', 'Open to All']
const STATES = ['Johor', 'Klang Valley', 'Kuala Lumpur', 'Nationwide',
  'Negeri Sembilan', 'Penang', 'Perak', 'Sarawak', 'Selangor', 'Terengganu']
const FIELDS = ['Open to all fields', 'Technology', 'Engineering']

type EventFormProps = {
  mode: 'create' | 'edit'
  initialData?: any
}

export default function EventForm({ mode, initialData }: EventFormProps) {
  const router = useRouter()
  const supabase = createClient()
  // Pre-fill with existing data in edit mode, empty values in create mode
  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    date_start: initialData?.date_start || '',
    date_end: initialData?.date_end || '',
    venue: initialData?.venue || '',
    state: initialData?.state || '',
    category: initialData?.category || '',
    audience: initialData?.audience || '',
    field: initialData?.field || '',
    capacity: initialData?.capacity || 0,
    description: initialData?.description || '',
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (mode === 'create') {
      // Insert a new event row into Supabase
      await supabase.from('events').insert(formData)
      console.log('Event created:', formData)
    } else {
      // Update the existing event by its id
      await supabase.from('events').update(formData).eq('id', initialData?.id)
    }
    router.push('/admin')
    // router.refresh()
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'capacity' ? parseInt(value) || 0 : value
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4 p-6">
      <h1 className="text-2xl font-bold">
        {mode === 'create' ? 'Create New Event' : 'Edit Event'}
      </h1>
      <input name="title" value={formData.title} onChange={handleChange}
        placeholder="Event title" required className="w-full border p-2 rounded" />
      <div className="grid grid-cols-2 gap-4">
        <input name="date_start" type="date" value={formData.date_start}
          onChange={handleChange} required className="border p-2 rounded" />
        <input name="date_end" type="date" value={formData.date_end}
          onChange={handleChange} required className="border p-2 rounded" />
      </div>
      <input name="venue" value={formData.venue} onChange={handleChange}
        placeholder="Venue" className="w-full border p-2 rounded" />
      <select name="state" value={formData.state} onChange={handleChange}
        className="w-full border p-2 rounded">
        <option value="">Select state</option>
        {STATES.map(s => <option key={s} value={s}>{s}</option>)}
      </select>
      <select name="category" value={formData.category} onChange={handleChange}
        className="w-full border p-2 rounded">
        <option value="">Select category</option>
        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select name="audience" value={formData.audience} onChange={handleChange}
        className="w-full border p-2 rounded">
        <option value="">Select audience</option>
        {AUDIENCES.map(a => <option key={a} value={a}>{a}</option>)}
      </select>
      <select name="field" value={formData.field} onChange={handleChange}
        className="w-full border p-2 rounded">
        <option value="">Select field</option>
        {FIELDS.map(f => <option key={f} value={f}>{f}</option>)}
      </select>
      <input name="capacity" type="number" value={formData.capacity}
        onChange={handleChange} placeholder="Capacity"
        className="w-full border p-2 rounded" />
      <textarea name="description" value={formData.description}
        onChange={handleChange} placeholder="Event description"
        className="w-full border p-2 rounded h-24" />
      <button type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        {mode === 'create' ? 'Create Event' : 'Save Changes'}
      </button>
    </form>
  )
}