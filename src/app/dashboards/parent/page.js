'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	Award,
	BellRing,
	BookOpen,
	CalendarDays,
	CheckCircle2,
	ChevronRight,
	Clock,
	GraduationCap,
	TrendingUp,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

// Demo Ma'lumotlar: Ota-onaning farzandlari
const CHILDREN_DATA = {
	'child-1': {
		id: 'child-1',
		name: 'Rustamov Umid',
		class: '11-A',
		gpa: '4.8',
		attendance: '98%',
		status: "A'lochi",
		pendingHomeworks: 1,
		recentGrades: [
			{
				id: 1,
				subject: 'Matematika',
				grade: 5,
				date: 'Bugun',
				type: 'Uy vazifasi',
			},
			{
				id: 2,
				subject: 'Fizika',
				grade: 5,
				date: 'Kecha',
				type: 'Laboratoriya ishi',
			},
		],
		todaySchedule: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Ona tili',
				status: 'completed',
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Matematika',
				status: 'current',
			},
		],
	},
	'child-2': {
		id: 'child-2',
		name: 'Rustamova Laylo',
		class: '5-B',
		gpa: '3.9',
		attendance: '92%',
		status: 'Yaxshi',
		pendingHomeworks: 3,
		recentGrades: [
			{
				id: 1,
				subject: 'Ona tili',
				grade: 4,
				date: 'Bugun',
				type: 'Yozma ish',
			},
			{
				id: 2,
				subject: 'Tabiatshunoslik',
				grade: 3,
				date: 'Kecha',
				type: "Og'zaki javob",
			},
		],
		todaySchedule: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Tabiatshunoslik',
				status: 'completed',
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Ingliz tili',
				status: 'current',
			},
		],
	},
}

export default function ParentDashboardPage() {
	const router = useRouter()
	// Dastlabki tanlangan farzand
	const [selectedChildId, setSelectedChildId] = useState('child-1')

	const currentChild = CHILDREN_DATA[selectedChildId]

	return (
		<div className='flex flex-col gap-8 max-w-7xl mx-auto w-full pb-10'>
			{/* 1. Sarlavha va Farzand tanlash qismi */}
			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div>
					<h1 className='text-3xl font-bold tracking-tight'>
						Xush kelibsiz, Alisher aka!
					</h1>
					<p className='text-muted-foreground mt-1'>
						Farzandlaringizning maktabdagi holati va o'zlashtirishi nazorati.
					</p>
				</div>

				{/* Child Switcher (Farzandni almashtirish) */}
				<div className='flex items-center gap-3 bg-primary/5 p-2 rounded-xl border border-primary/20'>
					<div className='h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
						<GraduationCap className='h-5 w-5 text-primary' />
					</div>
					<Select value={selectedChildId} onValueChange={setSelectedChildId}>
						<SelectTrigger className='w-[220px] font-bold border-none shadow-none bg-transparent focus:ring-0'>
							<SelectValue placeholder='Farzandni tanlang' />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value='child-1'>
								<div className='flex flex-col'>
									<span>Rustamov Umid</span>
									<span className='text-xs text-muted-foreground font-normal'>
										11-A sinfi
									</span>
								</div>
							</SelectItem>
							<SelectItem value='child-2'>
								<div className='flex flex-col'>
									<span>Rustamova Laylo</span>
									<span className='text-xs text-muted-foreground font-normal'>
										5-B sinfi
									</span>
								</div>
							</SelectItem>
						</SelectContent>
					</Select>
				</div>
			</div>

			{/* 2. Asosiy Ko'rsatkichlar (Tanlangan farzand bo'yicha) */}
			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
				{/* GPA - O'rtacha baho */}
				<Card className='shadow-sm border-border/50 transition-all'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							O'rtacha bahosi (GPA)
						</CardTitle>
						<div
							className={`h-9 w-9 rounded-full flex items-center justify-center ${parseFloat(currentChild.gpa) >= 4.5 ? 'bg-emerald-500/10 text-emerald-600' : 'bg-blue-500/10 text-blue-600'}`}
						>
							<TrendingUp className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{currentChild.gpa}</div>
						<p
							className={`text-xs mt-1 font-medium ${parseFloat(currentChild.gpa) >= 4.5 ? 'text-emerald-600' : 'text-blue-600'}`}
						>
							Holati: {currentChild.status}
						</p>
					</CardContent>
				</Card>

				{/* Davomat */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Oylik davomati
						</CardTitle>
						<div className='h-9 w-9 bg-primary/10 text-primary rounded-full flex items-center justify-center'>
							<CheckCircle2 className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div className='text-3xl font-bold'>{currentChild.attendance}</div>
						<p className='text-xs text-muted-foreground mt-1'>
							Sinf o'rtacha ko'rsatkichidan yuqori
						</p>
					</CardContent>
				</Card>

				{/* Uy vazifalari bildirishnomasi */}
				<Card
					className={`shadow-sm border-border/50 ${currentChild.pendingHomeworks > 1 ? 'bg-amber-500/5 border-amber-500/20' : ''}`}
				>
					<CardHeader className='flex flex-row items-center justify-between pb-2 space-y-0'>
						<CardTitle className='text-sm font-medium text-muted-foreground'>
							Vazifalar holati
						</CardTitle>
						<div
							className={`h-9 w-9 rounded-full flex items-center justify-center ${currentChild.pendingHomeworks > 1 ? 'bg-amber-500/20 text-amber-700' : 'bg-emerald-500/10 text-emerald-600'}`}
						>
							<BookOpen className='h-5 w-5' />
						</div>
					</CardHeader>
					<CardContent>
						<div
							className={`text-3xl font-bold ${currentChild.pendingHomeworks > 1 ? 'text-amber-700' : 'text-foreground'}`}
						>
							{currentChild.pendingHomeworks} ta
						</div>
						<p
							className={`text-xs mt-1 font-medium ${currentChild.pendingHomeworks > 1 ? 'text-amber-600' : 'text-muted-foreground'}`}
						>
							Bajarilishi kutilayotgan vazifalar
						</p>
					</CardContent>
				</Card>
			</div>

			{/* 3. Asosiy Bo'limlar */}
			<div className='grid gap-6 lg:grid-cols-2'>
				{/* CHAP TOMON: Oxirgi baholar */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader className='border-b bg-muted/10 pb-4 flex flex-row items-center justify-between'>
						<CardTitle className='text-lg flex items-center gap-2'>
							<Award className='h-5 w-5 text-primary' /> Oxirgi olingan baholar
						</CardTitle>
					</CardHeader>
					<CardContent className='p-0'>
						{currentChild.recentGrades.map((grade, idx) => (
							<div
								key={idx}
								className='p-5 border-b last:border-0 flex items-center justify-between hover:bg-muted/10 transition-colors'
							>
								<div className='space-y-1'>
									<p className='font-semibold text-foreground flex items-center gap-1.5'>
										{grade.subject}
									</p>
									<div className='flex items-center gap-2 text-xs text-muted-foreground'>
										<span className='flex items-center gap-1'>
											<Clock className='h-3 w-3' /> {grade.date}
										</span>
										<span>•</span>
										<span>{grade.type}</span>
									</div>
								</div>

								{/* Baho ko'rsatkichi */}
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
								onClick={() => router.push('/dashboards/parent/grades')}
							>
								Barcha baholarni ko'rish <ChevronRight className='h-4 w-4' />
							</Button>
						</div>
					</CardContent>
				</Card>

				{/* O'NG TOMON: Bugungi Dars Jadvali */}
				<Card className='shadow-sm border-border/50 flex flex-col'>
					<CardHeader className='border-b bg-muted/10 pb-4 flex flex-row items-center justify-between'>
						<CardTitle className='text-lg flex items-center gap-2'>
							<CalendarDays className='h-5 w-5 text-primary' /> Maktabdagi
							holati (Bugun)
						</CardTitle>
					</CardHeader>
					<CardContent className='p-0 flex-1'>
						<div className='p-4 bg-blue-50 border-b border-blue-100 flex items-start gap-3'>
							<BellRing className='h-5 w-5 text-blue-600 shrink-0 mt-0.5' />
							<p className='text-sm text-blue-800 font-medium'>
								Farzandingiz soat 07:45 da maktab binosiga kirgan. Hozirda{' '}
								<strong>
									{
										currentChild.todaySchedule.find(s => s.status === 'current')
											?.subject
									}
								</strong>{' '}
								darsida ishtirok etmoqda.
							</p>
						</div>

						{currentChild.todaySchedule.map((lesson, idx) => (
							<div
								key={idx}
								className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b last:border-0 transition-colors ${lesson.status === 'current' ? 'bg-primary/5 border-l-4 border-l-primary relative' : 'border-l-4 border-l-transparent'}`}
							>
								<div className='flex items-start gap-4'>
									<Badge
										variant={
											lesson.status === 'completed' ? 'secondary' : 'outline'
										}
										className={`h-8 w-8 rounded-full flex items-center justify-center p-0 shrink-0 text-base font-bold ${lesson.status === 'current' ? 'bg-background text-primary border-primary/30 shadow-sm' : ''}`}
									>
										{lesson.status === 'completed' ? (
											<CheckCircle2 className='h-4 w-4' />
										) : (
											lesson.order
										)}
									</Badge>
									<div className='space-y-1 pt-0.5'>
										<p
											className={`font-bold flex items-center gap-2 ${lesson.status === 'current' ? 'text-primary' : 'text-foreground'}`}
										>
											{lesson.subject}
										</p>
										<p className='text-xs text-muted-foreground flex items-center gap-1.5 font-medium'>
											<Clock className='h-3 w-3' /> {lesson.time}
										</p>
									</div>
								</div>

								<div className='mt-3 sm:mt-0'>
									{lesson.status === 'current' && (
										<Badge className='bg-primary/10 text-primary hover:bg-primary/20 border-none shadow-none'>
											Hozirgi dars
										</Badge>
									)}
									{lesson.status === 'completed' && (
										<Badge
											variant='secondary'
											className='bg-muted text-muted-foreground border-none'
										>
											O'tib bo'lindi
										</Badge>
									)}
								</div>
							</div>
						))}
					</CardContent>
					<div className='p-4 bg-muted/5 rounded-b-xl border-t mt-auto'>
						<Button
							variant='outline'
							className='w-full gap-2 text-primary hover:text-primary hover:bg-primary/5'
							onClick={() => router.push('/dashboards/parent/schedule')}
						>
							Haftalik jadvalni ko'rish <ChevronRight className='h-4 w-4' />
						</Button>
					</div>
				</Card>
			</div>
		</div>
	)
}
