'use client'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	AlertCircle,
	BookOpen,
	CalendarDays,
	GraduationCap,
	TrendingUp,
	Users,
} from 'lucide-react'

export default function DirectorDashboardPage() {
	// Real loyihada bu ma'lumotlar API orqali direktorning o'z maktabidan keladi
	const stats = {
		totalStudents: 1250,
		totalTeachers: 85,
		todayAttendance: 96, // foizda
		activeClasses: 42,
	}

	const recentActivities = [
		{
			id: 1,
			title: "Yangi o'qituvchi ro'yxatdan o'tdi",
			desc: "Matematika fani bo'yicha Aliyev B. tizimga qo'shildi.",
			time: '10 daqiqa oldin',
			type: 'success',
		},
		{
			id: 2,
			title: "Dars jadvali o'zgartirildi",
			desc: "11-'A' sinfining dushanba kungi jadvali tahrirlandi.",
			time: '1 soat oldin',
			type: 'info',
		},
		{
			id: 3,
			title: 'Davomat xabarnomasi',
			desc: "8-'B' sinfida 5 nafar o'quvchi sababsiz dars qoldirdi.",
			time: '2 soat oldin',
			type: 'warning',
		},
	]

	return (
		<div className='flex flex-col gap-8 max-w-7xl mx-auto w-full pb-10'>
			{/* Sarlavha */}
			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div>
					<h1 className='text-3xl font-bold tracking-tight'>
						Xush kelibsiz, Direktor!
					</h1>
					<p className='text-muted-foreground mt-1'>
						<strong className='text-foreground'>
							71-umumiy o'rta ta'lim maktabining
						</strong>{' '}
						bugungi holati va qisqacha hisoboti.
					</p>
				</div>
				<Badge
					variant='outline'
					className='h-8 px-4 text-primary border-primary/20 bg-primary/5 text-sm'
				>
					24-Mart, 2026-yil
				</Badge>
			</div>

			{/* 1. Statistika Kardi (Top Metrics) */}
			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Jami o'quvchilar
						</CardTitle>
						<div className='h-9 w-9 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center'>
							<GraduationCap className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{stats.totalStudents}</div>
						<p className='text-xs text-muted-foreground mt-1 flex items-center gap-1'>
							<TrendingUp className='h-3 w-3 text-emerald-500' /> +12 ta o'tgan
							oydan
						</p>
					</CardContent>
				</Card>

				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							O'qituvchilar
						</CardTitle>
						<div className='h-9 w-9 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center'>
							<Users className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{stats.totalTeachers}</div>
						<p className='text-xs text-muted-foreground mt-1 flex items-center gap-1'>
							Barcha shtatlar to'ldirilgan
						</p>
					</CardContent>
				</Card>

				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Bugungi davomat
						</CardTitle>
						<div className='h-9 w-9 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center'>
							<CalendarDays className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{stats.todayAttendance}%</div>
						<p className='text-xs text-muted-foreground mt-1 text-emerald-500 font-medium'>
							Me'yordagi ko'rsatkich
						</p>
					</CardContent>
				</Card>

				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Faol sinflar
						</CardTitle>
						<div className='h-9 w-9 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center'>
							<BookOpen className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{stats.activeClasses}</div>
						<p className='text-xs text-muted-foreground mt-1'>
							1-smena: 24 | 2-smena: 18
						</p>
					</CardContent>
				</Card>
			</div>

			{/* 2. Asosiy Bo'limlar (Bottom Section) */}
			<div className='grid gap-6 md:grid-cols-2'>
				{/* Oxirgi harakatlar */}
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='text-lg'>So'nggi faolliklar</CardTitle>
					</CardHeader>
					<CardContent className='space-y-6'>
						{recentActivities.map(activity => (
							<div key={activity.id} className='flex gap-4'>
								<div className='mt-0.5'>
									{activity.type === 'success' && (
										<div className='h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20' />
									)}
									{activity.type === 'info' && (
										<div className='h-2 w-2 rounded-full bg-blue-500 ring-4 ring-blue-500/20' />
									)}
									{activity.type === 'warning' && (
										<div className='h-2 w-2 rounded-full bg-amber-500 ring-4 ring-amber-500/20' />
									)}
								</div>
								<div className='flex flex-col space-y-1'>
									<span className='text-sm font-medium leading-none'>
										{activity.title}
									</span>
									<span className='text-sm text-muted-foreground'>
										{activity.desc}
									</span>
									<span className='text-xs text-muted-foreground/80 mt-1'>
										{activity.time}
									</span>
								</div>
							</div>
						))}
					</CardContent>
				</Card>

				{/* Tezkor havolalar (Quick Actions) */}
				<Card className='shadow-sm border-primary/10 bg-primary/5'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<AlertCircle className='h-5 w-5 text-primary' /> Tezkor amallar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-4'>
						<div className='flex items-center justify-between p-4 bg-background rounded-lg border shadow-sm transition-colors hover:border-primary/50 cursor-pointer'>
							<div className='flex items-center gap-3'>
								<Users className='h-5 w-5 text-muted-foreground' />
								<div className='font-medium'>O'qituvchilar ro'yxati</div>
							</div>
						</div>
						<div className='flex items-center justify-between p-4 bg-background rounded-lg border shadow-sm transition-colors hover:border-primary/50 cursor-pointer'>
							<div className='flex items-center gap-3'>
								<CalendarDays className='h-5 w-5 text-muted-foreground' />
								<div className='font-medium'>Dars jadvallarini tahrirlash</div>
							</div>
						</div>
						<div className='flex items-center justify-between p-4 bg-background rounded-lg border shadow-sm transition-colors hover:border-primary/50 cursor-pointer'>
							<div className='flex items-center gap-3'>
								<BookOpen className='h-5 w-5 text-muted-foreground' />
								<div className='font-medium'>Sinflar va jurnallar</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
