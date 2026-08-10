'use client'

import RegisterInterestForm from './RegisterInterestForm'
import CapacityBadge from './CapacityBadge'

export default function EventDetailPanel(
    { event, onClose }: { event: any; onClose: () => void }
) {
    return (
        <div className="fixed inset-0 bg-black/50 flex justify-end z-50"
            onClick={onClose}>
            <div className="bg-white w-96 p-6 overflow-y-auto"
                onClick={(e) => e.stopPropagation()}>
                <button onClick={onClose} className="text-gray-500 float-right">
                    Close
                </button>
                <h2 className="text-xl text-gray-600 font-bold mb-2">{event.title}</h2>
                <p className="text-sm text-gray-600 mb-1">
                    {event.date_start} to {event.date_end}
                </p>
                <p className="text-sm text-gray-600 mb-1">{event.venue}</p>
                <p className="text-sm text-gray-600 mb-3">{event.state}</p>
                <p className="text-gray-600 mb-4">{event.description}</p>
                {/* Show capacity status badge */}
                {event.capacityStatus && (
                    <CapacityBadge status={event.capacityStatus} />
                )}
                <h3 className="font-semibold text-gray-600 mb-2">Register Interest</h3>
                {/* Conditionally show form, full, or cancelled message */}
                {event.status === 'cancelled' ? (
                    <p className="text-red-600 font-medium">
                        This event has been cancelled — registration closed
                    </p>
                ) : event.capacityStatus === 'Full' ? (
                    <p className="text-red-600 font-medium">
                        This event is full
                    </p>
                ) : (
                    <RegisterInterestForm eventId={event.id} eventStatus={event.status} />
                )}
            </div>
        </div>
    )
}