'use client'

import Link from 'next/link'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'

type Event = {
  id: string
  title: string
  date_start: string
  date_end: string
  state: string
  category: string
  status: string
}

type AdminEventListProps = {
  events: Event[]
}

export default function AdminEventList({ events }: AdminEventListProps) {
  const router = useRouter()
  const supabase = createClient()

  // Set event status to cancelled (soft delete)
  async function handleCancel(id: string) {
    await supabase.from('events').update({ status: 'cancelled' }).eq('id', id)
    router.refresh()
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">All Events</h1>
        <Link href="/admin/new"
          className="bg-blue-600 text-white px-4 py-2 rounded">
          + New Event
        </Link>
      </div>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">Title</th>
            <th className="border p-2">Start</th>
            <th className="border p-2">End</th>
            <th className="border p-2">State</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map(event => (
            <tr key={event.id} className={event.status === 'cancelled'
              ? 'line-through text-gray-400' : ''}>
              <td className="border p-2">{event.title}</td>
              <td className="border p-2">{event.date_start}</td>
              <td className="border p-2">{event.date_end}</td>
              <td className="border p-2">{event.state}</td>
              <td className="border p-2">{event.category}</td>
              <td className="border p-2">{event.status}</td>
              <td className="border p-2 space-x-2">
                <Link href={`/admin/edit/${event.id}`}
                  className="text-blue-600 hover:underline">Edit</Link>
                {event.status !== 'cancelled' && (
                  <button onClick={() => handleCancel(event.id)}
                    className="text-red-600 hover:underline">Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}