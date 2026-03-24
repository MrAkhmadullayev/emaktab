import { NextResponse } from 'next/server'

export function middleware(request) {
	// Cookie dan user_role ni o'qiymiz
	const userRole = request.cookies.get('user_role')?.value
	const { pathname } = request.nextUrl

	// 1. HIMOYALANGAN YO'NALISHLAR (Dashboards)
	// Agar foydalanuvchi tizimga kirmagan bo'lsa va /dashboards ga kirmoqchi bo'lsa
	if (pathname.startsWith('/dashboards')) {
		if (!userRole) {
			// Login sahifasiga uloqtiramiz
			return NextResponse.redirect(new URL('/authentication', request.url))
		}

		// (Qo'shimcha Xavfsizlik) O'quvchi (student) admin panelga kirolmasligi uchun URL va Cookie dagi rolni solishtirish mumkin
		// if (!pathname.startsWith(`/dashboards/${userRole}`)) {
		//   return NextResponse.redirect(new URL(`/dashboards/${userRole}`, request.url))
		// }
	}

	// 2. GUEST YO'NALISHLAR (Authentication)
	// Agar foydalanuvchi tizimga allaqachon kirgan bo'lsa va yana login sahifasiga qaytmoqchi bo'lsa
	if (pathname.startsWith('/authentication') && userRole) {
		// O'zining oynasiga qaytarib yuboramiz
		return NextResponse.redirect(
			new URL(`/dashboards/${userRole}`, request.url),
		)
	}

	// Barcha boshqa holatlarda yo'lni davom ettirishga ruxsat beramiz
	return NextResponse.next()
}

// Middleware qaysi sahifalarda ishlashini belgilash
export const config = {
	matcher: [
		'/dashboards/:path*', // Barcha dashboard sahifalari
		'/authentication', // Login sahifasi
	],
}
