import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// SỬA TÊN HÀM THÀNH 'proxy' HOẶC THÊM 'default'
export function proxy(request: NextRequest) {
  const token = request.cookies.get('access_token')?.value
  const currentPath = request.nextUrl.pathname

  // Logic chặn trang chủ nếu chưa đăng nhập
  if (!token && (currentPath === '/' || currentPath.startsWith('/home'))) {
    const loginUrl = new URL('/login', request.url)
    return NextResponse.redirect(loginUrl)
  }

  if (token && (currentPath.startsWith('/login') || currentPath.startsWith('/register'))) {
    const homeUrl = new URL('/home', request.url)
    return NextResponse.redirect(homeUrl)
  }

  return NextResponse.next()
}

// Cấu hình matcher giữ nguyên
export const config = {
  matcher: [
    '/',
    '/home/:path*',
    '/login',
    '/register',
  ],
}