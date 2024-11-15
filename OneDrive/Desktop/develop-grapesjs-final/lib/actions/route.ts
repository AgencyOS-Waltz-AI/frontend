import { NextResponse } from 'next/server'
import api from '@/lib/axios'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const response = await api.post('/api/publish-template', {
      projectData: body.projectData,
      subdomain: body.subdomain
    })

    if (response.status === 200) {
      return NextResponse.json(response.data)
    } else {
      console.error('Publishing failed with status:', response.status)
      return NextResponse.json(
        { error: 'Failed to publish template' },
        { status: response.status }
      )
    }
  } catch (error) {
    console.error('Error publishing template:', error)
    return NextResponse.json(
      { error: 'An unexpected error occurred' },
      { status: 500 }
    )
  }
}
