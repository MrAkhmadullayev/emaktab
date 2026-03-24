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
	Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

// Demo Ma'lumotlar (Faqat shu o'qituvchiga tegishli haftalik darslar)
const mySchedule = [
	{
		day: 'Dushanba',
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				class: '11-A',
				subject: 'Matematika',
				room: '12-xona',
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				class: '11-B',
				subject: 'Matematika',
				room: '12-xona',
			},
			{
				order: 4,
				time: '10:30 - 11:15',
				class: '9-A',
				subject: 'Geometriya',
				room: '14-xona',
			},
		],
	},
	{
		day: 'Seshanba',
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				class: '9-B',
				subject: 'Geometriya',
				room: '14-xona',
			},
			{
				order: 3,
				time: '09:40 - 10:25',
				class: '11-A',
				subject: 'Matematika',
				room: '12-xona',
			},
		],
	},
	{
		day: 'Chorshanba',
		lessons: [
			{
				order: 2,
				time: '08:50 - 09:35',
				class: '5-A',
				subject: 'Matematika',
				room: '1-xona',
			},
			{
				order: 3,
				time: '09:40 - 10:25',
				class: '5-B',
				subject: 'Matematika',
				room: '2-xona',
			},
			{
				order: 5,
				time: '11:20 - 12:05',
				class: '11-B',
				subject: 'Geometriya',
				room: '12-xona',
			},
		],
	},
	{ day: 'Payshanba', lessons: [] }, // Bo'sh kun misoli
	{
		day: 'Juma',
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				class: '11-A',
				subject: 'Algebra',
				room: '12-xona',
			},
		],
	},
]

export function TeacherScheduleList() {
	const router = useRouter()

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
			{/* 1. Breadcrumb (Navigatsiya) */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/teacher'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Mening dars jadvalim</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* 2. Sarlavha (Hech qanday Action tugmalarsiz) */}
			<div className='flex flex-col gap-4 sm:flex-row sm:items-center justify-between border-b pb-6'>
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
						<h2 className='text-3xl font-bold tracking-tight'>
							Mening dars jadvalim
						</h2>
						<p className='text-muted-foreground mt-1'>
							Haftalik dars taqsimotingiz va xonalar ro'yxati.
						</p>
					</div>
				</div>
			</div>

			{/* 3. Haftalik Jadval Grid */}
			<div className='grid gap-6 md:grid-cols-2'>
				{mySchedule.map((dayData, index) => (
					<Card
						key={index}
						className='shadow-sm border-border/50 overflow-hidden'
					>
						{/* Kun nomi */}
						<CardHeader className='bg-muted/30 border-b pb-4'>
							<CardTitle className='flex items-center justify-between text-lg'>
								<span className='flex items-center gap-2'>
									<CalendarDays className='h-5 w-5 text-primary' />{' '}
									{dayData.day}
								</span>
								<Badge variant='secondary' className='font-normal'>
									{dayData.lessons.length} soat dars
								</Badge>
							</CardTitle>
						</CardHeader>

						<CardContent className='p-0'>
							{dayData.lessons.length > 0 ? (
								dayData.lessons.map((lesson, idx) => (
									<div
										key={idx}
										className='flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b last:border-0 hover:bg-muted/10 transition-colors'
									>
										{/* Chap qism: Soati va Fani */}
										<div className='flex items-start gap-4'>
											<Badge
												variant='outline'
												className='h-8 w-8 rounded-full flex items-center justify-center p-0 shrink-0 bg-primary/5 text-primary border-primary/20 text-base font-bold'
											>
												{lesson.order}
											</Badge>
											<div className='space-y-1'>
												<p className='font-semibold flex items-center gap-2'>
													<BookOpen className='h-4 w-4 text-muted-foreground' />{' '}
													{lesson.subject}
												</p>
												<p className='text-sm text-muted-foreground flex items-center gap-1.5'>
													<Clock className='h-3.5 w-3.5' /> {lesson.time}
												</p>
											</div>
										</div>

										{/* O'ng qism: Sinf va Xona */}
										<div className='mt-4 sm:mt-0 sm:text-right space-y-2'>
											<Badge
												variant='outline'
												className='text-sm border-primary/20 text-primary bg-primary/5 px-3 py-1 gap-1.5'
											>
												<Users className='h-3.5 w-3.5' /> {lesson.class} sinfi
											</Badge>
											<p className='text-sm flex items-center sm:justify-end gap-1.5 text-muted-foreground'>
												<MapPin className='h-4 w-4 text-muted-foreground' />{' '}
												Xona:{' '}
												<span className='font-medium text-foreground'>
													{lesson.room}
												</span>
											</p>
										</div>
									</div>
								))
							) : (
								// Dars bo'lmagan kun uchun bo'sh holat
								<div className='p-8 text-center text-muted-foreground flex flex-col items-center justify-center'>
									<div className='h-10 w-10 rounded-full bg-muted flex items-center justify-center mb-3'>
										<CalendarDays className='h-5 w-5 text-muted-foreground/50' />
									</div>
									<p>Bu kunda darsingiz yo'q</p>
									<p className='text-xs mt-1'>Dam olish kuni</p>
								</div>
							)}
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}
