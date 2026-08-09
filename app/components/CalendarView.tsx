'use client'

import { useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'
import '../styles/fullcalendar.css'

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
    console.log('Events received by component:', events) // Check browser console (F12)
    const [selectedState, setSelectedState] = useState('')

    // Filter events based on active selections
    const filteredEvents = events.filter((event) => {
        if (selectedState && event.state !== selectedState) return false
        return true
    })

    // Transform filtered events for FullCalendar
    const calendarEvents = filteredEvents.map((event) => ({
        id: event.id,
        title: event.title,
        start: event.date_start,
        // Append T23:59:59 so full-day event highlights include the entire end date
        end: `${event.date_end}T23:59:59`,
        backgroundColor: categoryColors[event.category] || '#3b82f6',
        borderColor: categoryColors[event.category] || '#3b82f6',
    }))

    return (
        <div>
            <div className="flex gap-4 mb-6 flex-wrap">
                <select value={selectedState} onChange={(e) => setSelectedState(e.target.value)} className="border rounded px-3 py-2">
                    <option value="">All States</option>
                    {states.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            <FullCalendar
                plugins={[dayGridPlugin]}
                initialView="dayGridMonth"
                initialDate={new Date()}
                headerToolbar={{ left: 'prev,next today', center: 'title', right: '' }}
                navLinks={true}
                events={calendarEvents}
                height="auto"
            />
        </div>
    )
}   