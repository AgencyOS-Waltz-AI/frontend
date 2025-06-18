export const formatStartDate = (dateString: string) => {
  if (!dateString) return 'Invalid date'

  let dateObject = new Date(dateString)

  if (isNaN(dateObject.getTime()) && dateString.includes('/')) {
    const [datePart, timePart] = dateString.split(', ')
    if (datePart && timePart) {
      const [day, month, year] = datePart.split('/')
      const [hour = '00', minute = '00', second = '00'] = timePart.split(':')
      if (day && month && year) {
        dateObject = new Date(
          `${year}-${month}-${day}T${hour}:${minute}:${second}`
        )
      }
    }
  }

  if (isNaN(dateObject.getTime())) return 'Invalid date'

  const dateOptions: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }
  const timeOptions: Intl.DateTimeFormatOptions = {
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }

  const formattedDate = new Intl.DateTimeFormat('en-US', dateOptions).format(
    dateObject
  )
  let formattedTime = new Intl.DateTimeFormat('en-US', timeOptions).format(
    dateObject
  )
  formattedTime = formattedTime.replace('AM', 'am').replace('PM', 'pm')

  return `${formattedDate} ${formattedTime}`
}
