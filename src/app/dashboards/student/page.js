'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	AlertCircle,
	Award,
	BookOpen,
	CalendarDays,
	CheckCircle2,
	ChevronRight,
	Clock,
	Star,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function StudentDashboardPage() {
	const router = useRouter()

	// Demo Data: O'quvchining shaxsiy ma'lumotlari
	const studentInfo = {
		name: 'Rustamov Umid',
		class: '11-A',
		gpa: '4.8', // O'rtacha baho
		attendance: '98%',
		pendingHomeworks: 2,
	}

	// Bugungi dars jadvali
	const todaysSchedule = [
		{
			order: 1,
			time: '08:00 - 08:45',
			subject: 'Ona tili va adabiyot',
			room: '12-xona',
			teacher: 'Karimova D.',
			status: 'completed',
		},
		{
			order: 2,
			time: '08:50 - 09:35',
			subject: 'Matematika',
			room: '12-xona',
			teacher: 'Aliyev B.',
			status: 'current',
		},
		{
			order: 3,
			time: '09:40 - 10:25',
			subject: 'Ingliz tili',
			room: 'Xorijiy-1',
			teacher: 'Smith J.',
			status: 'upcoming',
		},
		{
			order: 4,
			time: '10:30 - 11:15',
			subject: 'Fizika',
			room: 'Laboratoriya',
			teacher: 'Valiyev A.',
			status: 'upcoming',
		},
	]

	// Oxirgi olingan baholar
	const recentGrades = [
		{
			id: 1,
			subject: 'Matematika',
			grade: 5,
			date: 'Bugun',
			type: 'Uy vazifasi',
		},
		{
			id: 2,
			subject: 'Ingliz tili',
			grade: 4,
			date: 'Kecha',
			type: 'Choraklik test',
		},
		{
			id: 3,
			subject: 'Tarix',
			grade: 5,
			date: '2 kun oldin',
			type: "Og'zaki so'rov",
		},
	]

	return (
		<div className='flex flex-col gap-8 max-w-7xl mx-auto w-full pb-10'>
			{/* Sarlavha Qismi */}
			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div>
					<h1 className='text-3xl font-bold tracking-tight'>
						Salom, {studentInfo.name.split(' ')[1]}! 👋
					</h1>
					<p className='text-muted-foreground mt-1'>
						<strong className='text-foreground'>
							{studentInfo.class} sinfi
						</strong>{' '}
						o'quvchisi. Bugun senga omad tilaymiz!
					</p>
				</div>
				<Badge
					variant='outline'
					className='h-8 px-4 text-primary border-primary/20 bg-primary/5 text-sm'
				>
					Bugun: 24-Mart, 2026-yil
				</Badge>
			</div>

			{/* 1. Asosiy Ko'rsatkichlar (KPI) */}
			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
				{/* GPA - O'rtacha baho */}
				<Card className='shadow-sm border-border/50 bg-gradient-to-br from-amber-500/10 via-background to-background border-amber-500/20'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-amber-700'>
							O'rtacha o'zlashtirish (GPA)
						</CardTitle>
						<div className='h-9 w-9 bg-amber-500/20 text-amber-600 rounded-full flex items-center justify-center'>
							<Star className='h-5 w-5 fill-amber-500 text-amber-500' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold text-amber-600'>
							{studentInfo.gpa}
						</div>
						<p className='text-xs text-amber-600/80 mt-1 font-medium'>
							A'lochi o'quvchi maqomi
						</p>
					</CardContent>
				</Card>

				{/* Davomat */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Oylik davomat
						</CardTitle>
						<div className='h-9 w-9 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center'>
							<CheckCircle2 className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{studentInfo.attendance}</div>
						<p className='text-xs text-muted-foreground mt-1'>
							Jami 24 kundan 1 kun qoldirilgan
						</p>
					</CardContent>
				</Card>

				{/* Uy vazifalari */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Bajarilmagan vazifalar
						</CardTitle>
						<div className='h-9 w-9 bg-destructive/10 text-destructive rounded-full flex items-center justify-center'>
							<AlertCircle className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold text-destructive'>
							{studentInfo.pendingHomeworks} ta
						</div>
						<p className='text-xs text-destructive/80 mt-1 font-medium'>
							Ertangi darslar uchun
						</p>
					</CardContent>
				</Card>
			</div>

			{/* 2. Asosiy Bo'limlar */}
			<div className='grid gap-6 lg:grid-cols-3'>
				{/* CHAP TOMON: Bugungi Dars Jadvali (2ta ustun) */}
				<Card className='shadow-sm lg:col-span-2 border-border/50'>
					<CardHeader className='border-b bg-muted/10 pb-4 flex flex-row items-center justify-between'>
						<CardTitle className='text-xl flex items-center gap-2'>
							<CalendarDays className='h-5 w-5 text-primary' /> Bugungi darslar
						</CardTitle>
						<Button
							variant='ghost'
							size='sm'
							className='h-8 gap-1 text-primary'
							onClick={() => router.push('/dashboards/student/schedule')}
						>
							To'liq jadval <ChevronRight className='h-4 w-4' />
						</Button>
					</CardHeader>
					<CardContent className='p-0'>
						{todaysSchedule.map((lesson, idx) => (
							<div
								key={idx}
								className={`flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b last:border-0 transition-colors hover:bg-muted/10 ${lesson.status === 'current' ? 'bg-primary/5 relative overflow-hidden' : ''}`}
							>
								{/* Joriy dars bo'lsa chap tomonda chiziq tortish */}
								{lesson.status === 'current' && (
									<div className='absolute left-0 top-0 bottom-0 w-1 bg-primary'></div>
								)}

								<div className='flex items-start gap-5'>
									<div className='flex flex-col items-center gap-1 mt-1'>
										<Badge
											variant={
												lesson.status === 'completed' ? 'secondary' : 'outline'
											}
											className={`h-9 w-9 rounded-full flex items-center justify-center p-0 shrink-0 text-base font-bold ${lesson.status === 'current' ? 'bg-primary text-primary-foreground border-none' : lesson.status === 'upcoming' ? 'bg-primary/10 text-primary border-primary/20' : ''}`}
										>
											{lesson.status === 'completed' ? (
												<CheckCircle2 className='h-5 w-5' />
											) : (
												lesson.order
											)}
										</Badge>
									</div>
									<div className='space-y-1.5'>
										<p
											className={`font-bold text-lg flex items-center gap-2 ${lesson.status === 'current' ? 'text-primary' : 'text-foreground'}`}
										>
											<BookOpen
												className={`h-5 w-5 ${lesson.status === 'current' ? 'text-primary' : 'text-muted-foreground'}`}
											/>{' '}
											{lesson.subject}
										</p>
										<div className='flex items-center gap-3 text-sm text-muted-foreground'>
											<span className='flex items-center gap-1.5 bg-background border px-2 py-0.5 rounded-md font-medium shadow-sm'>
												<Clock className='h-3.5 w-3.5' /> {lesson.time}
											</span>
											<span className='flex items-center gap-1.5 bg-background border px-2 py-0.5 rounded-md font-medium shadow-sm'>
												Xona: {lesson.room}
											</span>
										</div>
									</div>
								</div>

								<div className='mt-5 sm:mt-0 sm:text-right space-y-1'>
									<p className='text-sm font-medium text-foreground'>
										{lesson.teacher}
									</p>
									<p className='text-xs text-muted-foreground'>O'qituvchi</p>
								</div>
							</div>
						))}
					</CardContent>
				</Card>

				{/* O'NG TOMON: Oxirgi baholar */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='border-b bg-muted/10 pb-4 flex flex-row items-center justify-between'>
						<CardTitle className='text-lg flex items-center gap-2'>
							<Award className='h-5 w-5 text-primary' /> Oxirgi baholar
						</CardTitle>
					</CardHeader>
					<CardContent className='p-0'>
						{recentGrades.map((grade, idx) => (
							<div
								key={idx}
								className='p-4 border-b last:border-0 flex items-center justify-between hover:bg-muted/10 transition-colors'
							>
								<div className='space-y-1'>
									<p className='font-semibold text-foreground flex items-center gap-1.5'>
										{grade.subject}
									</p>
									<div className='flex items-center gap-2 text-xs text-muted-foreground'>
										<span>{grade.date}</span>
										<span>•</span>
										<span>{grade.type}</span>
									</div>
								</div>
								{/* Baho ko'rsatkichi (5 yashil, 4 ko'k, 3 sariq) */}
								<div
									className={`h-10 w-10 flex items-center justify-center rounded-lg font-bold text-lg shadow-sm border
                  ${
										grade.grade === 5
											? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'
											: grade.grade === 4
												? 'bg-blue-500/10 text-blue-600 border-blue-500/20'
												: 'bg-amber-500/10 text-amber-600 border-amber-500/20'
									}`}
								>
									{grade.grade}
								</div>
							</div>
						))}
						<div className='p-4 bg-muted/5 rounded-b-xl border-t'>
							<Button
								variant='outline'
								className='w-full gap-2 text-primary hover:text-primary hover:bg-primary/5'
								onClick={() => router.push('/dashboards/student/grades')}
							>
								Barcha baholarni ko'rish <ChevronRight className='h-4 w-4' />
							</Button>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
