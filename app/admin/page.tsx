import { createClient } from '@/utils/supabase/server'
import AdminEventList from './components/AdminEventList'

// Server component: fetches all events for the admin table
export default async function AdminPage() {
  const supabase = await createClient()
  const { data: events } = await supabase
    .from('events')
    .select('id, title, date_start, date_end, state, category, status')
    .order('date_start', { ascending: true })

  return <AdminEventList events={events || []} />
}