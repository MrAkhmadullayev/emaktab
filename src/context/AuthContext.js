'use client'

import { useRouter } from 'next/navigation'
import { createContext, useContext, useEffect, useState } from 'react'

// Context yaratish
const AuthContext = createContext({})

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null)
	const [isAuthLoaded, setIsAuthLoaded] = useState(false)
	const router = useRouter()

	// Ilova yuklanganda Cookie'dan foydalanuvchini o'qish
	useEffect(() => {
		const getCookie = name => {
			const value = `; ${document.cookie}`
			const parts = value.split(`; ${name}=`)
			if (parts.length === 2) return parts.pop().split(';').shift()
			return null
		}

		const savedRole = getCookie('user_role')

		// Haqiqiy loyihada bu yerda tokenni tekshirish API so'rovi bo'ladi
		if (savedRole) {
			setUser({ role: savedRole })
		}
		setIsAuthLoaded(true)
	}, [])

	const login = userData => {
		// 1. Next.js Middleware o'qishi uchun Cookie'ga saqlaymiz (7 kun saqlanadi)
		document.cookie = `user_role=${userData.role}; path=/; max-age=${7 * 24 * 60 * 60}`

		// 2. Global State'ga yozamiz
		setUser(userData)

		// 3. O'zining dashboardiga yo'naltiramiz
		router.push(`/dashboards/${userData.role}`)
	}

	const logout = () => {
		// 1. Cookie'ni o'ldiramiz (muddatini o'tgan sanaga o'zgartirib)
		document.cookie =
			'user_role=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;'

		// 2. State'ni tozalaymiz
		setUser(null)

		// 3. Login sahifasiga otamiz
		router.push('/authentication')
	}

	return (
		<AuthContext.Provider value={{ user, login, logout, isAuthLoaded }}>
			{children}
		</AuthContext.Provider>
	)
}

// Qulay foydalanish uchun Custom Hook
export const useAuth = () => useContext(AuthContext)
