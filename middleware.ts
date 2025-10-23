import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // /admin/gallery 경로는 인증 확인
  if (request.nextUrl.pathname.startsWith('/admin/gallery')) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

    // 쿠키에서 인증 토큰 확인
    const token = request.cookies.get('sb-access-token')?.value
    
    if (!token) {
      // 인증되지 않은 경우 로그인 페이지로 리다이렉트
      return NextResponse.redirect(new URL('/admin', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/gallery/:path*']
}

