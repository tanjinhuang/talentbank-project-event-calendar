
import { createClient } from '@/utils/supabase/server'
import EventForm from '../../components/EventForm'

// In Next.js 15, dynamic route params are a Promise and must be awaited!
type EditEventPageProps = {
  params: Promise<{ id: string }>
}

export default async function EditEventPage({ params }: EditEventPageProps) {
  // 1. Unpack the params promise to retrieve the actual event ID
  const { id } = await params

  const supabase = await createClient()

  // 2. Query the database using the unwrapped, valid ID
  const { data: event } = await supabase
    .from('events')
    .select('*')
    .eq('id', id)
    .single()

  // 3. Pass the valid data down to the Event Form
  return <EventForm mode="edit" initialData={event} />
}
