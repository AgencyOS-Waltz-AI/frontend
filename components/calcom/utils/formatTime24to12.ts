export const formatTime24to12 = (time24: string) => {
  if (!time24) return ''
  const [h, m] = time24.split(':')
  let hour = parseInt(h, 10)
  const ampm = hour >= 12 ? 'pm' : 'am'
  hour = hour % 12 || 12
  return `${hour}:${m}${ampm}`
}
