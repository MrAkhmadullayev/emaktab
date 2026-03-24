'use client'

import { EmaktabWordmark } from '@/components/logo'
import { sidebarData } from '@/datas/sidebar'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

// Har bir menyu elementini render qiluvchi ichki komponent
const SidebarItem = ({ item, pathname, handleLinkClick }) => {
	const Icon = item.icon

	// Haqiqiy Senior yechimi: URL aynan teng bo'lsa yoki uning ichki sahifasi bo'lsa faol qilib ko'rsatadi
	const checkIsActive = href => {
		if (pathname === href) return true
		// Agar pathname '/dashboards/admin/schools/action' bo'lsa va href '/dashboards/admin/schools' bo'lsa, bu to'g'ri ishlashi uchun:
		if (pathname.startsWith(`${href}/`)) return true
		return false
	}

	// Agar ushbu ota-menyu ichidagi sub-menylardan biri faol bo'lsa, uni avtomatik ochib qo'yish
	const isChildActive = item.subItems?.some(sub => checkIsActive(sub.href))

	// Ochilib-yopilish (Accordion) holati
	const [isOpen, setIsOpen] = useState(isChildActive || false)

	// Ota menyuning faolligi
	const isActive = checkIsActive(item.href)

	// Oddiy menyu (ichki sahifalari yo'q) bo'lsa
	if (!item.subItems) {
		return (
			<Link
				href={item.href}
				onClick={handleLinkClick}
				className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
					isActive
						? 'bg-primary/10 text-primary'
						: 'text-muted-foreground hover:bg-muted hover:text-foreground'
				}`}
			>
				<Icon className='h-4 w-4' />
				{item.title}
			</Link>
		)
	}

	// Dropdown menyu (ichki sahifalari bor) bo'lsa
	return (
		<div className='flex flex-col gap-1'>
			{/* Ota tugma (Ochib yopish uchun) */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className={`flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
					isChildActive
						? 'text-primary'
						: 'text-muted-foreground hover:bg-muted hover:text-foreground'
				}`}
			>
				<div className='flex items-center gap-3'>
					<Icon className='h-4 w-4' />
					{item.title}
				</div>
				<ChevronDown
					className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
				/>
			</button>

			{/* Ichki elementlar (Silliq animatsiya bilan) */}
			<div
				className={`grid transition-all duration-200 ease-in-out ${
					isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
				}`}
			>
				<div className='overflow-hidden'>
					<div className='ml-4 mt-1 flex flex-col gap-1 border-l pl-2'>
						{item.subItems.map(sub => {
							const SubIcon = sub.icon
							const isSubActive = checkIsActive(sub.href)

							return (
								<Link
									key={sub.href}
									href={sub.href}
									onClick={handleLinkClick}
									className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
										isSubActive
											? 'bg-primary/10 text-primary'
											: 'text-muted-foreground hover:bg-muted hover:text-foreground'
									}`}
								>
									<SubIcon className='h-3.5 w-3.5' />
									{sub.title}
								</Link>
							)
						})}
					</div>
				</div>
			</div>
		</div>
	)
}

export function Sidebar({ role, isOpen, setIsOpen }) {
	const pathname = usePathname()
	const links = sidebarData[role] || []

	const handleLinkClick = () => {
		if (window.innerWidth < 768) {
			setIsOpen(false)
		}
	}

	return (
		<aside
			className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-card transition-transform duration-300 ease-in-out ${
				isOpen ? 'translate-x-0' : '-translate-x-full'
			}`}
		>
			<div className='flex h-16 items-center border-b px-6'>
				<Link href={`/dashboards/${role}`}>
					<EmaktabWordmark size='sm' />
				</Link>
			</div>

			<div className='flex-1 overflow-y-auto py-4'>
				<nav className='flex flex-col gap-1 px-3'>
					{links.map((link, index) => (
						<SidebarItem
							key={index}
							item={link}
							pathname={pathname}
							handleLinkClick={handleLinkClick}
						/>
					))}
				</nav>
			</div>

			<div className='border-t p-4'>
				<div className='rounded-lg bg-muted p-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
					Akkount roli: <span className='text-primary'>{role}</span>
				</div>
			</div>
		</aside>
	)
}
