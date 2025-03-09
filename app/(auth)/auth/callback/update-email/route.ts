import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')

  if (!code) {
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_DOMAIN}/agency/signin`
    )
  }

  const supabase = createClient()
  const { data, error } = await supabase.auth.exchangeCodeForSession(code)

  if (error || !data?.session?.user) {
    console.error('Error exchanging code for session:', error)
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_DOMAIN}/agency/signin`
    )
  }

  const { email } = data.session.user
  if (!email) {
    console.error('Email is undefined')
    return NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_DOMAIN}/agency/signin`
    )
  }

  return NextResponse.redirect(
    `${process.env.NEXT_PUBLIC_DOMAIN}/settings?update-email=success`
  )
}
