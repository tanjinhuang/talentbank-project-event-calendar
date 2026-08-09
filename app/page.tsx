import { createClient } from '@/utils/supabase/server'
import CalendarView from './components/CalendarView'

export default async function Home() {
  const supabase = await createClient()

  // Fetch all active events from the database
  const { data: events } = await supabase
    .from('events')
    .select('*')
    .eq('status', 'active')

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">
        Talentbank Career Fairs
      </h1>
      <CalendarView events={events || []} />
    </main>
  )
}