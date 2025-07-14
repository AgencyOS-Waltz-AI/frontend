const CONNECTIONS = [
  {
    id: 'google-calendar',
    slug: 'google-calendar',
    apiType: 'google-meet',
    apiResponseType: 'google_video',
    name: 'Google Calendar',
    description:
      'Google Calendar is a time management and scheduling service developed by Google. Allows users to create and edit events, with options available for type and time. Available to anyone that has a Gmail account on both mobile and web versions.',
    icon: (
      <img
        src='https://www.gstatic.com/calendar/images/dynamiclogo_2020q4/calendar_31_2x.png'
        alt='Google Calendar'
      />
    ),
    screenshots: [
      'https://app.cal.com/app-store/googlecalendar/GCal1.png',
      'https://app.cal.com/app-store/googlecalendar/GCal2.png'
    ],
    pricing: 'Free',
    contact: {
      website: 'https://cal.com/',
      email: 'help@cal.com'
    }
  },
  {
    id: 'google-meet',
    slug: 'google-meet',
    apiType: 'google-meet',
    apiResponseType: 'google_video',
    name: 'Google Meet',
    description:
      "Google Meet is Google's web-based video conferencing platform, designed to compete with major conferencing platforms.",
    icon: (
      <img
        src='https://app.cal.com/app-store/googlevideo/logo.webp'
        alt='Google Meet'
      />
    ),
    screenshots: [
      'https://app.cal.com/app-store/googlevideo/gmeet1.png',
      'https://app.cal.com/app-store/googlevideo/gmeet2.png'
    ],
    pricing: 'Free',
    contact: {
      website: 'https://cal.com/',
      email: 'help@cal.com'
    }
  },
  {
    id: 'zoom-video',
    slug: 'zoom',
    apiType: 'zoom',
    apiResponseType: 'zoom_video',
    name: 'Zoom Video',
    description:
      'Zoom is a secure and reliable video platform that supports all of your online communication needs. It can provide everything from one on one meetings, chat, phone, webinars, and large-scale online events. Available with both desktop, web, and mobile versions.',
    icon: (
      <img src='https://app.cal.com/app-store/zoomvideo/icon.svg' alt='Zoom' />
    ),
    screenshots: [
      'https://app.cal.com/app-store/zoomvideo/zoom1.jpg',
      'https://app.cal.com/app-store/zoomvideo/zoom2.png',
      'https://app.cal.com/app-store/zoomvideo/zoom3.png',
      'https://app.cal.com/app-store/zoomvideo/zoom4.png',
      'https://app.cal.com/app-store/zoomvideo/zoom5.png',
      'https://app.cal.com/app-store/zoomvideo/zoom6.png',
      'https://app.cal.com/app-store/zoomvideo/zoom7.png'
    ],
    pricing: 'Free',
    contact: {
      website: 'https://cal.com/',
      email: 'help@cal.com'
    }
  }
]

export default CONNECTIONS
