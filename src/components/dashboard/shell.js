'use client'

import { useEffect, useState } from 'react'
import { DashboardNavbar } from './navbar'
import { Sidebar } from './sidebar'

export function DashboardShell({ children, role }) {
	// Desktopda default ochiq (true), agar window object mavjud bo'lsa ekran kengligiga qarab boshlang'ich qiymat beramiz
	const [isOpen, setIsOpen] = useState(true)

	useEffect(() => {
		// Mount bo'lganda mobil qurilma bo'lsa, default yopiq bo'lishini ta'minlaymiz
		const checkScreenSize = () => {
			if (window.innerWidth < 768) {
				setIsOpen(false)
			}
		}
		checkScreenSize()
		window.addEventListener('resize', checkScreenSize)
		return () => window.removeEventListener('resize', checkScreenSize)
	}, [])

	return (
		<div className='min-h-screen bg-muted/30'>
			{/* Sidebar Component */}
			<Sidebar role={role} isOpen={isOpen} setIsOpen={setIsOpen} />

			{/* Asosiy kontent (Sidebar ochiq bo'lsa chapdan joy tashlaydi) */}
			<div
				className={`transition-all duration-300 ease-in-out ${
					isOpen ? 'md:ml-64' : 'ml-0'
				}`}
			>
				<DashboardNavbar isOpen={isOpen} setIsOpen={setIsOpen} role={role} />

				{/* Sahifalar (Pages) render bo'ladigan joy */}
				<main className='p-4 md:p-6 lg:p-8'>{children}</main>
			</div>

			{/* Mobil versiya uchun qoraytirilgan orqa fon (Overlay) */}
			{isOpen && (
				<div
					className='fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden'
					onClick={() => setIsOpen(false)}
				/>
			)}
		</div>
	)
}
