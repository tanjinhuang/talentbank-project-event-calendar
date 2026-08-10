import EventForm from '../components/EventForm'

// This page renders the create-event form at /admin/new
export default function NewEventPage() {
  return <EventForm mode="create" />
}