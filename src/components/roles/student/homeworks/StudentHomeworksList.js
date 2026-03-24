'use client'

import { Badge } from '@/components/ui/badge'
import {
	Breadcrumb,
	BreadcrumbItem,
	BreadcrumbLink,
	BreadcrumbList,
	BreadcrumbPage,
	BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
	AlertCircle,
	ArrowLeft,
	BookOpen,
	CalendarDays,
	CheckCircle2,
	CheckSquare,
	ChevronLeft,
	ChevronRight,
	Clock,
	FileText,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

// --- Demo Ma'lumotlar (Sanalar bo'yicha bog'langan) ---
// Haqiqiy loyihada bu ma'lumotlar API orqali 'selectedDate' ga qarab tortib kelinadi
const HOMEWORKS_DATA = {
	'2026-03-23': [
		// Kecha
		{
			id: 1,
			subject: 'Matematika',
			teacher: 'Aliyev B.',
			topic: 'Kvadrat tenglamalar',
			homework: '1-5 misollarni ishlash.',
			status: 'completed',
		},
		{
			id: 2,
			subject: 'Fizika',
			teacher: 'Valiyev A.',
			topic: 'Mexanika asoslari',
			homework: "10-paragrafni o'qish.",
			status: 'completed',
		},
	],
	'2026-03-24': [
		// Bugun
		{
			id: 3,
			subject: 'Ona tili va adabiyot',
			teacher: 'Karimova D.',
			topic: "Fe'l nisbatlari",
			homework: '45-mashqni yozma bajarish. Qoidalarni yodlash.',
			status: 'pending',
		},
		{
			id: 4,
			subject: 'Ingliz tili',
			teacher: 'Smith J.',
			topic: 'Present Continuous',
			homework: 'Workbook 24-bet, 1-3 mashqlar.',
			status: 'pending',
		},
		{
			id: 5,
			subject: 'Jismoniy tarbiya',
			teacher: "Toshmatov G'.",
			topic: 'Gimnastika',
			homework: '',
			status: 'none',
		}, // Vazifa yo'q
	],
	'2026-03-25': [
		// Ertaga
		{
			id: 6,
			subject: 'Matematika',
			teacher: 'Aliyev B.',
			topic: 'Viyet teoremasi',
			homework: '12-18 misollar, formulalarni yodlash.',
			status: 'pending',
		},
		{
			id: 7,
			subject: 'Kimyo',
			teacher: 'Rasulova F.',
			topic: 'Kislotalar',
			homework: '',
			status: 'none',
		},
		{
			id: 8,
			subject: 'Informatika',
			teacher: 'Qodirov D.',
			topic: 'Algoritmlar',
			homework: 'Daftarga blok-sxema chizish.',
			status: 'pending',
		},
	],
}

// Gorizontal sanalar ro'yxati (1 haftalik)
const DATES_LIST = [
	{ date: '2026-03-21', label: 'Shanba', day: '21' },
	{ date: '2026-03-22', label: 'Yakshanba', day: '22' },
	{ date: '2026-03-23', label: 'Dushanba', day: '23' },
	{ date: '2026-03-24', label: 'Seshanba', day: '24', isToday: true }, // Bugun
	{ date: '2026-03-25', label: 'Chorshanba', day: '25' },
	{ date: '2026-03-26', label: 'Payshanba', day: '26' },
	{ date: '2026-03-27', label: 'Juma', day: '27' },
]

export function StudentHomeworksList() {
	const router = useRouter()
	const [selectedDate, setSelectedDate] = useState('2026-03-24') // Default: Bugun

	// Tanlangan sanadagi vazifalarni olish (yo'q bo'lsa bo'sh massiv)
	const currentHomeworks = HOMEWORKS_DATA[selectedDate] || []

	// Qancha vazifa berilganini hisoblash
	const pendingCount = currentHomeworks.filter(
		h => h.status === 'pending',
	).length

	return (
		<div className='flex flex-col gap-6 max-w-5xl mx-auto w-full pb-10'>
			{/* 1. Navigatsiya */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/student'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Uy vazifalari</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* 2. Sarlavha */}
			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => router.back()}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-3xl font-bold tracking-tight'>Uy vazifalari</h2>
						<p className='text-muted-foreground mt-1'>
							Sanani tanlang va darslarga tayyorgarlik ko'ring.
						</p>
					</div>
				</div>
			</div>

			{/* 3. Sanalar Lentasi (Date Ribbon) */}
			<div className='bg-card border rounded-xl shadow-sm p-3 flex items-center justify-between sticky top-4 z-10'>
				<Button
					variant='ghost'
					size='icon'
					className='shrink-0 text-muted-foreground'
				>
					<ChevronLeft className='h-5 w-5' />
				</Button>

				<div className='flex flex-1 items-center justify-center gap-2 sm:gap-4 overflow-x-auto no-scrollbar px-2'>
					{DATES_LIST.map(d => {
						const isSelected = selectedDate === d.date
						return (
							<button
								key={d.date}
								onClick={() => setSelectedDate(d.date)}
								className={`flex flex-col items-center justify-center min-w-[65px] h-[75px] rounded-lg border transition-all ${
									isSelected
										? 'bg-primary border-primary text-primary-foreground shadow-md scale-105'
										: 'bg-background border-border/50 text-muted-foreground hover:bg-muted/50 hover:border-primary/30'
								}`}
							>
								<span
									className={`text-[10px] uppercase font-bold tracking-wider ${isSelected ? 'text-primary-foreground/80' : 'text-muted-foreground/70'}`}
								>
									{d.label.substring(0, 3)}
								</span>
								<span className='text-2xl font-bold mt-0.5'>{d.day}</span>
								{d.isToday && (
									<div
										className={`h-1.5 w-1.5 rounded-full mt-1 ${isSelected ? 'bg-white' : 'bg-primary'}`}
									></div>
								)}
							</button>
						)
					})}
				</div>

				<Button
					variant='ghost'
					size='icon'
					className='shrink-0 text-muted-foreground'
				>
					<ChevronRight className='h-5 w-5' />
				</Button>
			</div>

			{/* 4. Vazifalar Holati (KPI Info) */}
			<div className='flex items-center justify-between px-2'>
				<h3 className='font-bold text-lg flex items-center gap-2 text-foreground'>
					<CalendarDays className='h-5 w-5 text-primary' />
					{DATES_LIST.find(d => d.date === selectedDate)?.isToday
						? 'Bugungi darslar'
						: 'Tanlangan sana darslari'}
				</h3>
				{pendingCount > 0 && (
					<Badge
						variant='outline'
						className='bg-amber-500/10 text-amber-700 border-amber-500/20 gap-1.5 px-3 py-1'
					>
						<AlertCircle className='h-4 w-4' /> {pendingCount} ta bajarilmagan
						vazifa
					</Badge>
				)}
			</div>

			{/* 5. Asosiy Vazifalar Ro'yxati */}
			<div className='space-y-4'>
				{currentHomeworks.length > 0 ? (
					currentHomeworks.map((lesson, idx) => (
						<Card
							key={lesson.id}
							className={`shadow-sm overflow-hidden border-l-4 transition-colors hover:shadow-md ${
								lesson.status === 'pending'
									? 'border-l-amber-500'
									: lesson.status === 'completed'
										? 'border-l-emerald-500'
										: 'border-l-muted'
							}`}
						>
							<CardContent className='p-0 flex flex-col sm:flex-row'>
								{/* Dars Ma'lumoti (Chap tomon) */}
								<div className='sm:w-1/3 p-5 bg-muted/10 border-b sm:border-b-0 sm:border-r flex flex-col justify-center space-y-2'>
									<div className='flex items-center gap-2'>
										<Badge
											variant='outline'
											className='h-6 w-6 rounded-full flex items-center justify-center p-0 shrink-0 bg-background text-muted-foreground'
										>
											{idx + 1}
										</Badge>
										<p className='font-bold text-lg text-foreground'>
											{lesson.subject}
										</p>
									</div>
									<p className='text-sm text-muted-foreground flex items-center gap-1.5 font-medium ml-8'>
										<BookOpen className='h-4 w-4' /> O'tilgan mavzu:
									</p>
									<p className='text-sm font-semibold text-foreground leading-tight ml-8'>
										{lesson.topic}
									</p>
								</div>

								{/* Uy vazifasi (O'ng tomon) */}
								<div className='sm:w-2/3 p-5 flex flex-col justify-between space-y-4'>
									<div>
										<h4 className='text-sm font-bold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-2'>
											<FileText className='h-4 w-4' /> Uy vazifasi topshirig'i
										</h4>

										{lesson.status !== 'none' ? (
											<p className='text-base font-medium text-foreground bg-primary/5 p-3 rounded-lg border border-primary/10'>
												{lesson.homework}
											</p>
										) : (
											<p className='text-base font-medium text-muted-foreground italic flex items-center gap-2 p-3 bg-muted/30 rounded-lg'>
												<CheckSquare className='h-4 w-4 opacity-50' /> Bu fandan
												uy vazifasi berilmagan.
											</p>
										)}
									</div>

									{/* Vazifa holati (Status) */}
									<div className='flex items-center justify-end'>
										{lesson.status === 'pending' && (
											<Badge
												variant='secondary'
												className='bg-amber-100 text-amber-800 hover:bg-amber-200 gap-1.5 py-1 px-3 border-none'
											>
												<Clock className='h-3.5 w-3.5' /> Bajarilishi kutilmoqda
											</Badge>
										)}
										{lesson.status === 'completed' && (
											<Badge
												variant='secondary'
												className='bg-emerald-100 text-emerald-800 hover:bg-emerald-200 gap-1.5 py-1 px-3 border-none'
											>
												<CheckCircle2 className='h-3.5 w-3.5' /> Bajarildi
											</Badge>
										)}
										{lesson.status === 'none' && (
											<Badge
												variant='outline'
												className='text-muted-foreground gap-1.5 py-1 px-3'
											>
												Vazifa yo'q
											</Badge>
										)}
									</div>
								</div>
							</CardContent>
						</Card>
					))
				) : (
					// Agar tanlangan sanada darslar bo'lmasa (masalan Yakshanba)
					<div className='p-12 text-center text-muted-foreground flex flex-col items-center justify-center bg-muted/10 rounded-xl border border-dashed'>
						<div className='h-16 w-16 rounded-full bg-background flex items-center justify-center mb-4 shadow-sm border'>
							<CheckCircle2 className='h-8 w-8 text-emerald-500' />
						</div>
						<h3 className='font-bold text-xl text-foreground'>Ajoyib kun!</h3>
						<p className='mt-2 text-muted-foreground max-w-sm mx-auto'>
							Bu sanada darslar va vazifalar yo'q. Vaqtdan unumli foydalanib dam
							oling yoki takrorlang.
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
