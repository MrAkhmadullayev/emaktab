'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuGroup,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuPortal,
	DropdownMenuSeparator,
	DropdownMenuSub,
	DropdownMenuSubContent,
	DropdownMenuSubTrigger,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAuth } from '@/context/AuthContext'
import { users } from '@/datas/users'
import { LogOut, Menu, Monitor, Moon, Settings, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useRouter } from 'next/navigation'

export function DashboardNavbar({ isOpen, setIsOpen, role }) {
	const { logout } = useAuth()
	const { setTheme } = useTheme()
	const router = useRouter()

	// Real loyihada bu ma'lumot Context yoki API dan keladi
	// Hozir mock data orqali shu rolga mos userni topamiz
	const currentUser = users.find(u => u.role === role) || users[0]

	// Ism-sharifdan initsial yasash (masalan: Sadriddin Akhmadullayev -> SA)
	const getInitials = name => {
		return name
			.split(' ')
			.map(n => n[0])
			.join('')
			.substring(0, 2)
			.toUpperCase()
	}

	const handleLogout = () => {
		// Kelajakda bu yerda token o'chiriladi
		logout()
		router.push('/authentication')
	}

	return (
		<header className='sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60 md:px-6'>
			<div className='flex items-center gap-4'>
				<Button
					variant='ghost'
					size='icon'
					onClick={() => setIsOpen(!isOpen)}
					aria-label='Menyuni ochish/yopish'
				>
					<Menu className='h-5 w-5' />
				</Button>
			</div>

			<div className='flex items-center gap-3'>
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant='ghost' className='relative h-9 w-9 rounded-full'>
							<Avatar className='h-9 w-9'>
								<AvatarFallback className='bg-primary/10 text-primary'>
									{getInitials(currentUser.name)}
								</AvatarFallback>
							</Avatar>
						</Button>
					</DropdownMenuTrigger>

					<DropdownMenuContent className='w-56' align='end' forceMount>
						{/* Profil ma'lumotlari */}
						<DropdownMenuLabel className='font-normal'>
							<div className='flex flex-col space-y-1'>
								<p className='text-sm font-medium leading-none'>
									{currentUser.name}
								</p>
								<p className='text-xs leading-none text-muted-foreground'>
									{currentUser.phone}
								</p>
							</div>
						</DropdownMenuLabel>
						<DropdownMenuSeparator />

						<DropdownMenuGroup>
							<DropdownMenuItem
								onClick={() => router.push(`/dashboards/${role}/settings`)}
							>
								<Settings className='mr-2 h-4 w-4' />
								<span>Sozlamalar</span>
							</DropdownMenuItem>

							{/* Tema o'zgartirish qismi (Sub menu) */}
							<DropdownMenuSub>
								<DropdownMenuSubTrigger>
									<Sun className='mr-2 h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
									<Moon className='absolute mr-2 h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
									<span>Mavzu (Theme)</span>
								</DropdownMenuSubTrigger>
								<DropdownMenuPortal>
									<DropdownMenuSubContent>
										<DropdownMenuItem onClick={() => setTheme('light')}>
											<Sun className='mr-2 h-4 w-4' /> Yorug'
										</DropdownMenuItem>
										<DropdownMenuItem onClick={() => setTheme('dark')}>
											<Moon className='mr-2 h-4 w-4' /> Qorong'u
										</DropdownMenuItem>
										<DropdownMenuItem onClick={() => setTheme('system')}>
											<Monitor className='mr-2 h-4 w-4' /> Tizim
										</DropdownMenuItem>
									</DropdownMenuSubContent>
								</DropdownMenuPortal>
							</DropdownMenuSub>
						</DropdownMenuGroup>

						<DropdownMenuSeparator />

						{/* Chiqish tugmasi */}
						<DropdownMenuItem
							onClick={handleLogout}
							className='text-destructive focus:bg-destructive/10 focus:text-destructive'
						>
							<LogOut className='mr-2 h-4 w-4' />
							<span>Tizimdan chiqish</span>
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	)
}
