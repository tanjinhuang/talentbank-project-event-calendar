import { createClient } from '@/utils/supabase/server'

// Query registration counts grouped by event_id
export async function getRegistrationCounts() {
  const supabase = await createClient()

  const { data, error } = await supabase
    .from('registrations')
    .select('event_id')

  if (error || !data) return {}

  // Count registrations per event
  const counts: Record<string, number> = {}
  data.forEach((row) => {
    counts[row.event_id] = (counts[row.event_id] || 0) + 1
  })

  return counts
}