export const formatStartDate = (dateString: string) => {
  const [datePart, timePart] = dateString.split(', ')
  const [day, month, year] = datePart.split('/')
  const [hour, minute, second] = timePart.split(':')

  const dateObject = new Date(
    `${year}-${month}-${day}T${hour}:${minute}:${second}`
  )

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
