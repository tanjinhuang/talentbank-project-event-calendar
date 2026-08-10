import { createClient } from '@/utils/supabase/server'
import CalendarView from './components/CalendarView'
import { getRegistrationCounts } from '@/utils/getRegistrationCounts'
import { getCapacityStatus } from '@/utils/getCapacityStatus'

export default async function Home() {
  const supabase = await createClient()

  // Fetch all active events from the database
  const { data } = await supabase
    .from('events')
    .select('*')
  const events = data ?? []

  // Fetch registration counts for capacity tracking
  const counts = await getRegistrationCounts()

  // Enrich each event with its capacity status
  const enrichedEvents = events.map((event) => ({
    ...event,
    registrationCount: counts[event.id] || 0,
    capacityStatus: getCapacityStatus(
      counts[event.id] || 0,
      event.capacity
    ),
  }))
  
  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Talentbank Career Fairs
      </h1>
      <CalendarView events={enrichedEvents} />
    </main>
  )
}