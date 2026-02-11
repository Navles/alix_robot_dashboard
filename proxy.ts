import { NextResponse } from 'next/server'

export function proxy(request: any) {
  // Check authentication
  const isAuthenticated = request.cookies.get('auth-token')
  
  if (!isAuthenticated) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
  
  return NextResponse.next()
}

// Specify which paths this middleware runs on
export const config = {
  matcher: '/dashboard/:path*'
}