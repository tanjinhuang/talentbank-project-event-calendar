import { createClient } from '@/utils/supabase/client'

// Check for active events in the same state with overlapping dates
export async function checkConflicts({ state, date_start, date_end, excludeId }: {
  state: string
  date_start: string
  date_end: string
  excludeId?: string
}) {
  const supabase = createClient()
  const params = { state, date_start, date_end, excludeId }

  let query = supabase
    .from('events')
    .select('id, title')
    .eq('state', params.state)
    .neq('status', 'cancelled')
    .lte('date_start', params.date_end)
    .gte('date_end', params.date_start)

  // Exclude the current event when editing
  if (params.excludeId) {
    query = query.neq('id', params.excludeId)
  }

  const { data, error } = await query
  if (error) {
    console.error('Error checking conflicts:', error)
    return []
  }
  return data || []
}