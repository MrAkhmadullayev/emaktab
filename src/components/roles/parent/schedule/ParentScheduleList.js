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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	ArrowLeft,
	BookOpen,
	CalendarDays,
	Clock,
	GraduationCap,
	MapPin,
	ShieldCheck,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

// --- Demo Ma'lumotlar (Farzandlar kesimida) ---
const CHILDREN_SCHEDULE_DATA = {
	'child-1': {
		id: 'child-1',
		name: 'Rustamov Umid',
		class: '11-A',
		schedule: [
			{
				day: 'Dushanba',
				isToday: false,
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Ona tili',
						teacher: 'Karimova D.',
						room: '12-xona',
						isCurrent: false,
					},
					{
						order: 2,
						time: '08:50 - 09:35',
						subject: 'Matematika',
						teacher: 'Aliyev B.',
						room: '12-xona',
						isCurrent: false,
					},
					{
						order: 3,
						time: '09:40 - 10:25',
						subject: 'Ingliz tili',
						teacher: 'Smith J.',
						room: 'Xorijiy-1',
						isCurrent: false,
					},
				],
			},
			{
				day: 'Seshanba',
				isToday: true, // Aytaylik bugun Seshanba
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Fizika',
						teacher: 'Valiyev A.',
						room: 'Laboratoriya',
						isCurrent: false,
					},
					{
						order: 2,
						time: '08:50 - 09:35',
						subject: 'Matematika',
						teacher: 'Aliyev B.',
						room: '12-xona',
						isCurrent: true,
					}, // Hozirgi dars
					{
						order: 3,
						time: '09:40 - 10:25',
						subject: 'Jismoniy tarbiya',
						teacher: "Toshmatov G'.",
						room: 'Sport zal',
						isCurrent: false,
					},
				],
			},
			{
				day: 'Chorshanba',
				isToday: false,
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Tarix',
						teacher: 'Eshmatova Guli',
						room: '9-xona',
						isCurrent: false,
					},
					{
						order: 2,
						time: '08:50 - 09:35',
						subject: 'Ona tili',
						teacher: 'Karimova D.',
						room: '12-xona',
						isCurrent: false,
					},
				],
			},
			{
				day: 'Payshanba',
				isToday: false,
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Informatika',
						teacher: 'Qodirov D.',
						room: 'Kompyuter xonasi',
						isCurrent: false,
					},
				],
			},
			{
				day: 'Juma',
				isToday: false,
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Matematika',
						teacher: 'Aliyev B.',
						room: '12-xona',
						isCurrent: false,
					},
				],
			},
			{ day: 'Shanba', isToday: false, lessons: [] }, // Dars yo'q
		],
	},
	'child-2': {
		id: 'child-2',
		name: 'Rustamova Laylo',
		class: '5-B',
		schedule: [
			{
				day: 'Dushanba',
				isToday: false,
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Tabiatshunoslik',
						teacher: 'Eshmatova G.',
						room: '5-xona',
						isCurrent: false,
					},
					{
						order: 2,
						time: '08:50 - 09:35',
						subject: 'Ona tili',
						teacher: 'Karimova D.',
						room: '5-xona',
						isCurrent: false,
					},
				],
			},
			{
				day: 'Seshanba',
				isToday: true,
				lessons: [
					{
						order: 1,
						time: '08:00 - 08:45',
						subject: 'Matematika',
						teacher: 'Sobirov Q.',
						room: '5-xona',
						isCurrent: false,
					},
					{
						order: 2,
						time: '08:50 - 09:35',
						subject: 'Ingliz tili',
						teacher: 'Smith J.',
						room: 'Xorijiy-2',
						isCurrent: true,
					},
				],
			},
			// ... qolgan kunlar
			{ day: 'Chorshanba', isToday: false, lessons: [] },
			{ day: 'Payshanba', isToday: false, lessons: [] },
			{ day: 'Juma', isToday: false, lessons: [] },
			{ day: 'Shanba', isToday: false, lessons: [] },
		],
	},
}

export function ParentScheduleList() {
	const router = useRouter()
	// Tanlangan farzandni boshqarish
	const [selectedChildId, setSelectedChildId] = useState('child-1')

	const childData = CHILDREN_SCHEDULE_DATA[selectedChildId]

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
			{/* 1. Navigatsiya */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/parent'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Dars Jadvali</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* 2. Sarlavha va Farzand tanlash */}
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
						<h2 className='text-3xl font-bold tracking-tight flex items-center gap-2'>
							Haftalik dars jadvali
						</h2>
						<p className='text-muted-foreground mt-1'>
							Farzandingizning darslari va xonalar taqsimoti.
						</p>
					</div>
				</div>

				{/* Child Switcher */}
				<div className='flex items-center gap-3 bg-primary/5 p-2 rounded-xl border border-primary/20 transition-all hover:bg-primary/10'>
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

			{/* 3. Haftalik Jadval Grid (Dinamik yangilanadi) */}
			<div
				key={childData.id}
				className='grid gap-6 md:grid-cols-2 animate-in fade-in duration-500 slide-in-from-bottom-4'
			>
				{childData.schedule.map((dayData, index) => (
					<Card
						key={index}
						className={`shadow-sm overflow-hidden transition-colors border-2 ${
							dayData.isToday
								? 'border-primary/50 ring-2 ring-primary/10 shadow-md'
								: 'border-border/50'
						}`}
					>
						{/* Kun nomi */}
						<CardHeader
							className={`border-b pb-4 ${dayData.isToday ? 'bg-primary/10' : 'bg-muted/30'}`}
						>
							<CardTitle className='flex items-center justify-between text-lg'>
								<span
									className={`flex items-center gap-2 ${dayData.isToday ? 'text-primary' : 'text-foreground'}`}
								>
									<CalendarDays className='h-5 w-5' />
									{dayData.day}{' '}
									{dayData.isToday && (
										<span className='text-xs font-bold bg-primary text-white px-2 py-0.5 rounded-md ml-2 uppercase tracking-wide'>
											Bugun
										</span>
									)}
								</span>
								{dayData.lessons.length > 0 && (
									<Badge
										variant='secondary'
										className='font-normal bg-background/50 backdrop-blur-sm border-primary/10'
									>
										{dayData.lessons.length} soat
									</Badge>
								)}
							</CardTitle>
						</CardHeader>

						{/* Darslar */}
						<CardContent className='p-0'>
							{dayData.lessons.length > 0 ? (
								dayData.lessons.map((lesson, idx) => (
									<div
										key={idx}
										className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b last:border-0 transition-colors relative 
                      ${lesson.isCurrent ? 'bg-primary/5 hover:bg-primary/10' : 'hover:bg-muted/10'}
                    `}
									>
										{/* Hozirgi dars indikatori */}
										{lesson.isCurrent && (
											<div className='absolute left-0 top-0 bottom-0 w-1.5 bg-primary rounded-r-md'></div>
										)}

										{/* Chap qism: Soati va Fani */}
										<div className='flex items-start gap-4'>
											<div className='flex flex-col items-center'>
												<Badge
													variant={lesson.isCurrent ? 'default' : 'outline'}
													className={`h-8 w-8 rounded-full flex items-center justify-center p-0 shrink-0 text-base font-bold shadow-sm ${!lesson.isCurrent ? 'bg-background text-muted-foreground border-border/60' : ''}`}
												>
													{lesson.order}
												</Badge>
												{idx !== dayData.lessons.length - 1 && (
													<div className='w-px h-6 bg-border my-1 hidden sm:block opacity-50'></div>
												)}
											</div>

											<div className='space-y-1.5 pt-0.5'>
												<p
													className={`font-bold flex items-center gap-2 ${lesson.isCurrent ? 'text-primary text-lg' : 'text-foreground'}`}
												>
													<BookOpen
														className={`h-4 w-4 ${lesson.isCurrent ? 'text-primary' : 'text-muted-foreground'}`}
													/>
													{lesson.subject}
												</p>
												<p className='text-sm text-muted-foreground flex items-center gap-1.5 font-medium'>
													<Clock className='h-3.5 w-3.5' /> {lesson.time}
												</p>
											</div>
										</div>

										{/* O'ng qism: O'qituvchi va Xona */}
										<div className='mt-4 sm:mt-0 sm:text-right space-y-2 bg-muted/30 sm:bg-transparent p-3 sm:p-0 rounded-lg'>
											<p className='text-sm font-medium flex items-center sm:justify-end gap-1.5 text-foreground'>
												<User className='h-4 w-4 text-primary/70' />{' '}
												{lesson.teacher}
											</p>
											<p className='text-sm flex items-center sm:justify-end gap-1.5 text-muted-foreground'>
												<MapPin className='h-4 w-4 text-muted-foreground' />{' '}
												Xona:{' '}
												<span className='font-semibold text-foreground'>
													{lesson.room}
												</span>
											</p>
										</div>
									</div>
								))
							) : (
								// Dars yo'q kunga dizayn
								<div className='p-8 text-center text-muted-foreground flex flex-col items-center justify-center bg-emerald-50/30'>
									<div className='h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3'>
										<ShieldCheck className='h-6 w-6 text-emerald-600' />
									</div>
									<h3 className='font-medium text-emerald-800'>
										Dars yo'q, dam olish kuni!
									</h3>
									<p className='text-xs mt-1 text-emerald-600/80'>
										Oila davrasida vaqt o'tkazish uchun ajoyib imkoniyat.
									</p>
								</div>
							)}
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}
