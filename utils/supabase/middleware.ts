import { createServerClient } from '@supabase/ssr';
import { NextRequest, NextResponse } from 'next/server';
import { DEFAULT_SUBACCOUNT_ID, DEFAULT_LANDING_ID } from '../constants';
import prisma from '@/prisma/prisma-client';

// Public routes that don't require authentication
const publicUrls = [
  '/agency/signin',
  '/agency/signup',
  '/agency/reset-password',
  '/agency/password-recovery',
  '/auth/callback',
  '/health',
  '/builder',
];

export async function updateSession(request: NextRequest) {
  const supabaseResponse = NextResponse.next();

  // Ensure Supabase credentials exist
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.error('Missing Supabase environment variables!');
    return supabaseResponse;
  }

  // Initialize Supabase Server Client
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, { ...options });
          });
        },
      },
    }
  );

  // Fetch the user from Supabase
  const { data: { user }, error } = await supabase.auth.getUser();

  if (error) {
    console.error('Supabase Session Error:', error.message);
  }

  // console.log('User Authentication Status:', user ? 'Authenticated' : 'Not Authenticated');

  const currentPath = request.nextUrl.pathname;

  // Redirect unauthenticated users away from protected pages
  if (!user && !publicUrls.includes(currentPath)) {
    // console.log("No user session. Redirecting to '/agency/signin'...");
    return NextResponse.redirect(new URL('/agency/signin', request.url));
  }

  // Redirect authenticated users away from public pages
  if (user && publicUrls.includes(currentPath)) {
    // Fetch user data with AgencyUser and Permissions
    const userData = await prisma.user.findUnique({
      where: { email: user.email },
      include: {
        AgencyUser: {
          include: {
            Permissions: true,
          },
        },
      },
    });

    // Determine subaccountId
    let subaccountId = DEFAULT_SUBACCOUNT_ID;
    if (userData?.AgencyUser?.Permissions && userData.AgencyUser.Permissions.length > 0) {
      subaccountId = userData.AgencyUser.Permissions[0].subAccountId;
    }

    // Fetch a landing associated with the subaccountId
    let landingId = DEFAULT_LANDING_ID;
    const landing = await prisma.landing.findFirst({
      where: { subAccountId: subaccountId },
    });

    if (landing) {
      landingId = landing.id;
    }

    // console.log(`Authenticated user detected. Redirecting to '/subaccount/${subaccountId}/landings/${landingId}/landings'...`);
    return NextResponse.redirect(new URL(`/subaccount/${subaccountId}/landings/${landingId}/landings`, request.url));
  }

  // Ensure cookies sync properly
  return supabaseResponse;
}