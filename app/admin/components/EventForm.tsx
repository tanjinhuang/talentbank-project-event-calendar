'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { checkConflicts } from '@/utils/checkConflicts'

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

    // 1. All useState hooks MUST be inside the component
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        date_start: initialData?.date_start || '',
        date_end: initialData?.date_end || '',
        venue: initialData?.venue || '',
        state: initialData?.state || '',
        category: initialData?.category || '',
        audience: initialData?.audience || '',
        field: initialData?.field || '',
        capacity: initialData?.capacity || '',
        description: initialData?.description || '',
    })

    const [conflictWarnings, setConflictWarnings] = useState<{ id: string; title: string }[]>([])
    const [overrideConflicts, setOverrideConflicts] = useState(false)

    // 2. Helper function placed inside the component body
    async function handleConflictCheck() {
        if (!formData.state || !formData.date_start || !formData.date_end) {
            setConflictWarnings([])
            return
        }

        const conflicts = await checkConflicts({
            state: formData.state,
            date_start: formData.date_start,
            date_end: formData.date_end,
            excludeId: initialData?.id, // Replaced eventId with initialData?.id
        })
        setConflictWarnings(conflicts)
        setOverrideConflicts(false)
    }

    // 3. Run check automatically whenever state or dates change
    useEffect(() => {
        handleConflictCheck()
    }, [formData.state, formData.date_start, formData.date_end])

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault()

        // Block submit if conflicts exist and admin hasn't checked override
        if (conflictWarnings.length > 0 && !overrideConflicts) {
            alert('Please resolve or override venue conflicts before saving.')
            return
        }

        if (mode === 'create') {
            await supabase.from('events').insert(formData)
        } else {
            await supabase.from('events').update(formData).eq('id', initialData?.id)
        }
        router.push('/admin')
        router.refresh()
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

            {/* Conflict Warning Banner */}
            {conflictWarnings.length > 0 && (
                <div className="bg-amber-900/40 border border-amber-600 text-amber-200 p-4 rounded space-y-2">
                    <p className="font-semibold">⚠️ Scheduling Conflict Detected:</p>
                    <ul className="list-disc pl-5 text-sm">
                        {conflictWarnings.map((c) => (
                            <li key={c.id}>Clashes with event: "{c.title}"</li>
                        ))}
                    </ul>
                    <label className="flex items-center gap-2 pt-2 text-sm">
                        <input
                            type="checkbox"
                            checked={overrideConflicts}
                            onChange={(e) => setOverrideConflicts(e.target.checked)}
                        />
                        Override clash warning and save anyway
                    </label>
                </div>
            )}

            <input name="title" value={formData.title} onChange={handleChange}
                placeholder="Event title" required className="w-full border p-2 rounded" />
            <div className="grid grid-cols-2 gap-4">
                <input name="date_start" type="date" value={formData.date_start}
                    onChange={handleChange} onBlur={handleConflictCheck} required className="border p-2 rounded" />
                <input name="date_end" type="date" value={formData.date_end}
                    onChange={handleChange} onBlur={handleConflictCheck} required className="border p-2 rounded" />
            </div>
            <input name="venue" value={formData.venue} onChange={handleChange}
                placeholder="Venue" className="w-full border p-2 rounded" />
            <select name="state" value={formData.state} onChange={handleChange} onBlur={handleConflictCheck}
                className="w-full border p-2 rounded">
                <option value="">Select state</option>
                {STATES.map(s => <option key={s} value={s} className="bg-black text-white">{s}</option>)}
            </select>
            <select name="category" value={formData.category} onChange={handleChange} 
                className="w-full border p-2 rounded">
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c} className="bg-black text-white">{c}</option>)}
            </select>
            <select name="audience" value={formData.audience} onChange={handleChange}
                className="w-full border p-2 rounded">
                <option value="">Select audience</option>
                {AUDIENCES.map(a => <option key={a} value={a} className="bg-black text-white">{a}</option>)}
            </select>
            <select name="field" value={formData.field} onChange={handleChange}
                className="w-full border p-2 rounded">
                <option value="">Select field</option>
                {FIELDS.map(f => <option key={f} value={f} className="bg-black text-white">{f}</option>)}
            </select>
            <input name="capacity" type="number" value={formData.capacity}
                onChange={handleChange} placeholder="Capacity" min="0"
                className="w-full border p-2 rounded" />
            <textarea name="description" value={formData.description}
                onChange={handleChange} placeholder="Event description"
                className="w-full border p-2 rounded h-24" />

            {conflictWarnings.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-300 rounded p-4">
                <p className="font-semibold text-yellow-800">
                Scheduling conflict detected:
                </p>
                <ul className="list-disc ml-4 text-yellow-700">
                {conflictWarnings.map((event) => (
                    <li key={event.id}>{event.title}</li>
                ))}
                </ul>
                <button
                type="button"
                onClick={() => setOverrideConflicts(true)}
                className="mt-2 text-sm underline text-yellow-800"
                >
                Override and save anyway
                </button>
            </div>
            )}

            <button type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                {mode === 'create' ? 'Create Event' : 'Save Changes'}
            </button>
        </form>
    )
}