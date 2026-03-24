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
	ArrowLeft,
	BookOpen,
	CalendarDays,
	Clock,
	MapPin,
	ShieldCheck,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

// Demo Ma'lumotlar (Faqat shu o'quvchining sinfiga tegishli haftalik darslar)
const mySchedule = [
	{
		day: 'Dushanba',
		isToday: false,
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Ona tili va adabiyot',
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
				subject: 'Matematika',
				teacher: 'Aliyev B.',
				room: '12-xona',
				isCurrent: false,
			},
			{
				order: 4,
				time: '10:30 - 11:15',
				subject: 'Jismoniy tarbiya',
				teacher: "Toshmatov G'.",
				room: 'Sport zal',
				isCurrent: false,
			},
		],
	},
	{
		day: 'Seshanba',
		isToday: true, // Bugun deylik
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Ingliz tili',
				teacher: 'Smith J.',
				room: 'Xorijiy-1',
				isCurrent: false,
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Matematika',
				teacher: 'Aliyev B.',
				room: '12-xona',
				isCurrent: true,
			}, // Hozir bo'layotgan dars
			{
				order: 3,
				time: '09:40 - 10:25',
				subject: 'Informatika',
				teacher: 'Qodirov D.',
				room: 'Laboratoriya',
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
				subject: 'Fizika',
				teacher: 'Valiyev A.',
				room: '14-xona',
				isCurrent: false,
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Ona tili va adabiyot',
				teacher: 'Karimova D.',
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
		day: 'Payshanba',
		isToday: false,
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Kimyo',
				teacher: 'Rasulova F.',
				room: 'Laboratoriya',
				isCurrent: false,
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Tarix',
				teacher: 'Eshmatova Guli',
				room: '9-xona',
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
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Jismoniy tarbiya',
				teacher: "Toshmatov G'.",
				room: 'Sport zal',
				isCurrent: false,
			},
		],
	},
	{
		day: 'Shanba',
		isToday: false,
		lessons: [], // Bo'sh kun
	},
]

export function StudentScheduleList() {
	const router = useRouter()
	const studentClass = '11-A'

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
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
						<BreadcrumbPage>Dars Jadvali</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* 2. Sarlavha va Sinf */}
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
							Haftalik jadvalingiz
						</h2>
						<p className='text-muted-foreground mt-1'>
							Sizga taalluqli bo'lgan barcha darslar va xonalar ro'yxati.
						</p>
					</div>
				</div>
				<div className='flex items-center gap-2'>
					<span className='text-sm font-medium text-muted-foreground'>
						Sizning sinfingiz:
					</span>
					<Badge
						variant='outline'
						className='bg-primary/10 text-primary border-primary/20 text-base py-1 px-3'
					>
						{studentClass}
					</Badge>
				</div>
			</div>

			{/* 3. Haftalik Jadval Grid */}
			<div className='grid gap-6 md:grid-cols-2'>
				{mySchedule.map((dayData, index) => (
					<Card
						key={index}
						className={`shadow-sm overflow-hidden transition-colors border-2 ${
							dayData.isToday
								? 'border-primary/50 ring-2 ring-primary/10 shadow-md'
								: 'border-border/50'
						}`}
					>
						{/* Kun nomi (Agar bugun bo'lsa boshqacha chiqadi) */}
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
									<Badge variant='secondary' className='font-normal'>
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
										{/* Hozirgi darsning chap qismidagi indikatori */}
										{lesson.isCurrent && (
											<div className='absolute left-0 top-0 bottom-0 w-1 bg-primary'></div>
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
												{/* Jadvallar orasidagi kichik chiziq */}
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
												<User className='h-4 w-4 text-primary' />{' '}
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
								// Dars yo'q kunga (Shanba) dizayn
								<div className='p-8 text-center text-muted-foreground flex flex-col items-center justify-center bg-emerald-50/30'>
									<div className='h-12 w-12 rounded-full bg-emerald-100 flex items-center justify-center mb-3'>
										<ShieldCheck className='h-6 w-6 text-emerald-600' />
									</div>
									<h3 className='font-medium text-emerald-800'>
										Dars yo'q, dam olish kuni!
									</h3>
									<p className='text-xs mt-1 text-emerald-600/80'>
										Kuningizni mazmunli o'tkazing.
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
