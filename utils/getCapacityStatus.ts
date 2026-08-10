// Determine capacity status based on registration count vs capacity
export function getCapacityStatus(
  registrationCount: number,
  capacity: number
): 'Open' | 'Filling Up' | 'Full' {
  // At or over capacity
  if (registrationCount >= capacity) return 'Full'
  // 80% or more filled
  if (registrationCount / capacity >= 0.8) return 'Filling Up'
  // Under 80%
  return 'Open'
}