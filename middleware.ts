import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const cookie = request.cookies.get('login')
  const isLoginPage = request.nextUrl.pathname === '/login'

  if (!cookie && !isLoginPage) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

// 👇 이거 추가!!
export const config = {
  matcher: ['/((?!_next|favicon.ico).*)'],
}