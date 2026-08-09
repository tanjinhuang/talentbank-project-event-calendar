import { createClient } from '@/utils/supabase/server'
import CalendarView from './components/CalendarView'

export default async function Home() {
  const supabase = await createClient()

  // Fetch all events
  const { data: events, error } = await supabase
    .from('events')
    .select('*, venues(name, state)')

  // Log errors to terminal if the query fails
  if (error) {
    console.error('Supabase fetch error:', error)
  } else {
    console.log('Fetched events count:', events?.length)
  }

  // Flatten joined venue state for frontend filtering
  const formattedEvents = (events || []).map((event) => ({
    ...event,
    state: event.venues?.state || 'Nationwide',
  }))

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Talentbank Career Fairs
      </h1>
      <CalendarView events={formattedEvents} />
    </main>
  )
}