'use client'

// Renders a coloured badge based on capacity status
export default function CapacityBadge(
  { status }: { status: 'Open' | 'Filling Up' | 'Full' }
) {
  const colors = {
    'Open': 'bg-green-100 text-green-800',
    'Filling Up': 'bg-amber-100 text-amber-800',
    'Full': 'bg-red-100 text-red-800',
  }

  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium ${colors[status]}`}>
      {status}
    </span>
  )
}