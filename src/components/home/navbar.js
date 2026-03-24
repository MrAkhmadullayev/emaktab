'use client'

import { EmaktabWordmark } from '@/components/logo'
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { LogIn, Menu, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

export function Navbar() {
	const { setTheme } = useTheme()

	return (
		<header className='sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md'>
			<div className='container mx-auto flex h-16 max-w-7xl items-center justify-between px-4'>
				{/* Logotip va Matn: matn rangi `text-foreground` orqali Dark/Light ga moslashadi */}
				<Link
					href='/'
					className='text-foreground transition-opacity hover:opacity-80'
				>
					<EmaktabWordmark />
				</Link>

				<nav className='flex items-center gap-4'>
					<Button asChild variant='ghost' className='hidden sm:flex gap-2'>
						<Link href='/authentication'>
							<LogIn className='h-4 w-4' />
							Tizimga kirish
						</Link>
					</Button>

					<DropdownMenu>
						<DropdownMenuTrigger asChild>
							<Button variant='outline' size='icon'>
								<Sun className='h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0' />
								<Moon className='absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100' />
								<span className='sr-only'>Mavzuni almashtirish</span>
							</Button>
						</DropdownMenuTrigger>
						<DropdownMenuContent align='end'>
							<DropdownMenuItem onClick={() => setTheme('light')}>
								Yorug'
							</DropdownMenuItem>
							<DropdownMenuItem onClick={() => setTheme('dark')}>
								Qorong'u
							</DropdownMenuItem>
							<DropdownMenuItem onClick={() => setTheme('system')}>
								Tizim
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>

					{/* Mobile Menu Toggle */}
					<Button variant='ghost' size='icon' className='sm:hidden'>
						<Menu className='h-5 w-5' />
					</Button>
				</nav>
			</div>
		</header>
	)
}
