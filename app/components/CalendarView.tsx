'use client'

import { useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'

// Colour map for event categories
const categoryColors: Record<string, string> = {
  'Meet Employers': '#3b82f6',
  'Networking': '#22c55e',
  'Get Mentored': '#a855f7',
  'Learn Skills': '#f97316',
}

// Filter options matching Talentbank's taxonomy
const categories = ['Meet Employers', 'Networking', 'Get Mentored', 'Learn Skills']
const audiences = ['For Candidates', 'For Employers', 'Open to All']
const states = ['Johor', 'Klang Valley', 'Kuala Lumpur', 'Nationwide',
  'Negeri Sembilan', 'Penang', 'Perak', 'Sarawak', 'Selangor', 'Terengganu']

export default function CalendarView({ events }: { events: any[] }) {
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedAudience, setSelectedAudience] = useState('')
  const [selectedState, setSelectedState] = useState('')

  // Filter events based on active selections
  const filteredEvents = events.filter((event) => {
    if (selectedCategory && event.category !== selectedCategory) return false
    if (selectedAudience && event.audience !== selectedAudience) return false
    if (selectedState && event.state !== selectedState) return false
    return true
  })

  // Transform filtered events for FullCalendar
  const calendarEvents = filteredEvents.map((event) => ({
    id: event.id,
    title: event.title,
    start: event.date_start,
    end: event.date_end,
    backgroundColor: categoryColors[event.category] || '#6b7280',
    borderColor: categoryColors[event.category] || '#6b7280',
    // When mapping events to FullCalendar format, add className for cancelled
    className: event.status === 'cancelled' ? 'line-through opacity-50' : '',
  }))
  return (
    <div>
      <div className="flex gap-4 mb-6 flex-wrap">
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={selectedAudience} onChange={(e) => setSelectedAudience(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All Audiences</option>
          {audiences.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} className="border rounded px-3 py-2">
          <option value="">All States</option>
          {states.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={calendarEvents}
        height="auto"
      />
    </div>
  )
}