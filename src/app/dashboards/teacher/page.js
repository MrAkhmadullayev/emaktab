'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	AlertCircle,
	BookOpen,
	CalendarDays,
	CheckCircle2,
	CheckSquare,
	Clock,
	Edit3,
	Users,
} from 'lucide-react'

export default function TeacherDashboardPage() {
	// Demo Data (API dan keladi)
	const stats = {
		totalStudents: 145, // U dars beradigan jami o'quvchilar
		todayLessons: 4,
		unmarkedAttendance: 1, // Bugun davomat olinmagan darslar soni
		averageGrade: 4.2, // O'rtacha o'zlashtirish
	}

	const todaysSchedule = [
		{
			order: 1,
			time: '08:00 - 08:45',
			class: '11-A',
			subject: 'Matematika',
			room: '12-xona',
			status: 'completed',
		},
		{
			order: 2,
			time: '08:50 - 09:35',
			class: '11-B',
			subject: 'Matematika',
			room: '12-xona',
			status: 'current',
		},
		{
			order: 3,
			time: '09:40 - 10:25',
			class: '9-A',
			subject: 'Geometriya',
			room: '14-xona',
			status: 'upcoming',
		},
		{
			order: 4,
			time: '10:30 - 11:15',
			class: '9-B',
			subject: 'Geometriya',
			room: '14-xona',
			status: 'upcoming',
		},
	]

	return (
		<div className='flex flex-col gap-8 max-w-7xl mx-auto w-full pb-10'>
			{/* Sarlavha */}
			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div>
					<h1 className='text-3xl font-bold tracking-tight'>
						Xush kelibsiz, Aliyev Botir!
					</h1>
					<p className='text-muted-foreground mt-1'>
						Sizning bugungi darslaringiz va o'quvchilarning faollik holati.
					</p>
				</div>
				<Badge
					variant='outline'
					className='h-8 px-4 text-primary border-primary/20 bg-primary/5 text-sm'
				>
					24-Mart, 2026-yil
				</Badge>
			</div>

			{/* 1. Statistika Kardi */}
			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-4'>
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Bugungi darslar
						</CardTitle>
						<div className='h-9 w-9 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center'>
							<CalendarDays className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{stats.todayLessons} soat</div>
						<p className='text-xs text-muted-foreground mt-1 text-blue-500 font-medium'>
							Jadval bo'yicha
						</p>
					</CardContent>
				</Card>

				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Jami o'quvchilarim
						</CardTitle>
						<div className='h-9 w-9 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center'>
							<Users className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>
							{stats.totalStudents} nafar
						</div>
						<p className='text-xs text-muted-foreground mt-1'>
							4 ta sinf bo'yicha
						</p>
					</CardContent>
				</Card>

				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							O'rtacha o'zlashtirish
						</CardTitle>
						<div className='h-9 w-9 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center'>
							<BookOpen className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>
							{stats.averageGrade}{' '}
							<span className='text-lg text-muted-foreground font-normal'>
								baho
							</span>
						</div>
						<p className='text-xs text-muted-foreground mt-1 flex items-center gap-1 text-emerald-500 font-medium'>
							Yaxshi ko'rsatkich
						</p>
					</CardContent>
				</Card>

				<Card className='shadow-sm border-border/50 bg-amber-500/5 border-amber-500/20'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-amber-700'>
							Olinmagan davomat
						</CardTitle>
						<div className='h-9 w-9 bg-amber-500/10 text-amber-600 rounded-full flex items-center justify-center'>
							<AlertCircle className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold text-amber-700'>
							{stats.unmarkedAttendance} ta
						</div>
						<p className='text-xs mt-1 text-amber-600'>Davomatni to'ldiring</p>
					</CardContent>
				</Card>
			</div>

			{/* 2. Asosiy Bo'limlar */}
			<div className='grid gap-6 md:grid-cols-3'>
				{/* Bugungi dars jadvali */}
				<Card className='shadow-sm md:col-span-2'>
					<CardHeader className='border-b bg-muted/20 pb-4'>
						<CardTitle className='text-xl flex items-center gap-2'>
							<Clock className='h-5 w-5 text-primary' /> Bugungi darslarim
						</CardTitle>
					</CardHeader>
					<CardContent className='p-0'>
						{todaysSchedule.map((lesson, idx) => (
							<div
								key={idx}
								className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b last:border-0 transition-colors hover:bg-muted/10 ${lesson.status === 'current' ? 'bg-primary/5' : ''}`}
							>
								<div className='flex items-start gap-5'>
									<div className='flex flex-col items-center gap-1 mt-1'>
										<Badge
											variant={
												lesson.status === 'completed' ? 'secondary' : 'outline'
											}
											className={`h-9 w-9 rounded-full flex items-center justify-center p-0 shrink-0 text-base font-bold ${lesson.status === 'current' ? 'bg-primary text-primary-foreground' : lesson.status === 'upcoming' ? 'bg-primary/10 text-primary border-primary/20' : ''}`}
										>
											{lesson.status === 'completed' ? (
												<CheckCircle2 className='h-5 w-5' />
											) : (
												lesson.order
											)}
										</Badge>
									</div>
									<div className='space-y-1.5'>
										<p className='font-bold text-lg flex items-center gap-2'>
											<BookOpen
												className={`h-5 w-5 ${lesson.status === 'current' ? 'text-primary' : 'text-muted-foreground'}`}
											/>{' '}
											{lesson.subject}
										</p>
										<div className='flex items-center gap-3 text-sm text-muted-foreground'>
											<span className='flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded-md font-medium'>
												<Clock className='h-3.5 w-3.5' /> {lesson.time}
											</span>
											<span className='flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded-md font-medium'>
												Xona: {lesson.room}
											</span>
										</div>
									</div>
								</div>
								<div className='mt-5 sm:mt-0 sm:text-right space-y-3'>
									<Badge
										variant='outline'
										className='text-sm border-primary/20 text-primary bg-primary/5 px-3 py-1'
									>
										{lesson.class} sinfi
									</Badge>
									{lesson.status === 'current' && (
										<div className='flex justify-end gap-2'>
											<Button size='sm' variant='default' className='h-8 gap-1'>
												<Edit3 className='h-3 w-3' /> Baholash
											</Button>
										</div>
									)}
								</div>
							</div>
						))}
					</CardContent>
				</Card>

				{/* Tezkor amallar */}
				<Card className='shadow-sm border-primary/10'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<AlertCircle className='h-5 w-5 text-primary' /> Tezkor amallar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-4'>
						<Button
							variant='outline'
							className='h-14 justify-start px-4 text-base font-medium shadow-sm border-primary/20 hover:bg-primary/5'
						>
							<CheckSquare className='mr-3 h-5 w-5 text-primary' /> Davomat
							olish
						</Button>
						<Button
							variant='outline'
							className='h-14 justify-start px-4 text-base font-medium shadow-sm border-primary/20 hover:bg-primary/5'
						>
							<Edit3 className='mr-3 h-5 w-5 text-primary' /> Jurnalga baho
							qo'yish
						</Button>
						<Button
							variant='outline'
							className='h-14 justify-start px-4 text-base font-medium shadow-sm hover:bg-muted/50'
						>
							<CalendarDays className='mr-3 h-5 w-5 text-muted-foreground' />{' '}
							To'liq jadvalni ko'rish
						</Button>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
