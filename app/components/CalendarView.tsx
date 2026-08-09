'use client'

import FullCalendar from '@fullcalendar/react'
import dayGridPlugin from '@fullcalendar/daygrid'

// Colour map for event categories
const categoryColors: Record<string, string> = {
  'Meet Employers': '#3b82f6',
  'Networking': '#22c55e',
  'Get Mentored': '#a855f7',
  'Learn Skills': '#f97316',
}

export default function CalendarView({ events }: { events: any[] }) {
  // Transform events into FullCalendar's expected format
  const calendarEvents = events.map((event) => ({
    id: event.id,
    title: event.title,
    start: event.date_start,
    end: event.date_end,
    backgroundColor: categoryColors[event.category] || '#6b7280',
    borderColor: categoryColors[event.category] || '#6b7280',
  }))

  return (
    <FullCalendar
      plugins={[dayGridPlugin]}
      initialView="dayGridMonth"
      events={calendarEvents}
      height="auto"
    />
  )
}