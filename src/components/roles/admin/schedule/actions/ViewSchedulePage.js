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
	Building,
	CalendarDays,
	Clock,
	Edit,
	GraduationCap,
	Info,
	Loader2,
	MapPin,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function ViewSchedulePage({ dayId, role, schoolId, classId }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [scheduleInfo, setScheduleInfo] = useState(null)
	const [lessons, setLessons] = useState([])

	useEffect(() => {
		// API orqali ma'lumotlarni yuklab olish (Simulyatsiya)
		const fetchSchedule = async () => {
			await new Promise(res => setTimeout(res, 600))

			setScheduleInfo({
				shift: '1-smena (Ertalabki)',
				updatedAt: '24.03.2026, 06:45',
				totalLessons: 3,
			})

			// Darslar tartib bilan kelmasa ham, Front-end da tartiblab (sort) olamiz
			const fetchedLessons = [
				{
					id: 101,
					order: 1,
					startTime: '08:00',
					endTime: '08:45',
					subject: 'Ona tili',
					teacher: 'Karimova D.',
					room: '12-xona',
				},
				{
					id: 103,
					order: 3,
					startTime: '09:40',
					endTime: '10:25',
					subject: 'Ingliz tili',
					teacher: 'Smith J.',
					room: 'Xorijiy-1',
				},
				{
					id: 102,
					order: 2,
					startTime: '08:50',
					endTime: '09:35',
					subject: 'Matematika',
					teacher: 'Aliyev B.',
					room: '12-xona',
				},
			].sort((a, b) => a.order - b.order)

			setLessons(fetchedLessons)
			setLoading(false)
		}

		fetchSchedule()
	}, [dayId])

	if (loading) {
		return (
			<div className='flex h-[60vh] flex-col items-center justify-center gap-4'>
				<Loader2 className='h-10 w-10 animate-spin text-primary' />
				<p className='text-muted-foreground font-medium'>
					Jadval yuklanmoqda...
				</p>
			</div>
		)
	}

	return (
		<div className='flex flex-col gap-8 max-w-5xl mx-auto pb-10 w-full'>
			{/* 1. Breadcrumb */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin/schedule'>
							Dars jadvallari
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink
							href={`/dashboards/admin/schedule/actions?action=schedule&role=${role}&school=${schoolId}&classId=${classId}`}
						>
							{classId} sinfi
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{dayId} (Ko'rish)</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* 2. Header & Actions */}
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
						<h2 className='text-3xl font-bold tracking-tight'>
							{dayId} kungi jadval
						</h2>
						<div className='flex items-center gap-3 mt-2'>
							<Badge variant='secondary' className='text-sm shadow-sm'>
								{classId} sinfi
							</Badge>
							<Badge
								variant='outline'
								className='text-sm shadow-sm text-primary border-primary/20 bg-primary/5'
							>
								{scheduleInfo?.shift}
							</Badge>
						</div>
					</div>
				</div>

				<Button
					onClick={() =>
						router.push(
							`/dashboards/admin/schedule/actions?action=schedule&role=${role}&school=${schoolId}&classId=${classId}&edit=${dayId}`,
						)
					}
					className='gap-2 shadow-sm'
				>
					<Edit className='h-4 w-4' /> Tahrirlashga o'tish
				</Button>
			</div>

			<div className='grid gap-6 md:grid-cols-3'>
				{/* 3. Yon panel (Axborot) - Chap tomonda yoki mobil versiyada tepada */}
				<div className='md:col-span-1 space-y-6'>
					<Card className='shadow-sm border-primary/10 bg-primary/5'>
						<CardHeader className='pb-4'>
							<CardTitle className='text-lg flex items-center gap-2'>
								<Info className='h-5 w-5 text-primary' /> Umumiy ma'lumot
							</CardTitle>
						</CardHeader>
						<CardContent className='space-y-4'>
							<div className='grid gap-1 border-b border-primary/10 pb-3'>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<Building className='h-4 w-4' /> Maktab
								</span>
								<p className='font-semibold'>{schoolId}</p>
							</div>
							<div className='grid gap-1 border-b border-primary/10 pb-3'>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<GraduationCap className='h-4 w-4' /> Sinf
								</span>
								<p className='font-semibold'>{classId} sinfi</p>
							</div>
							<div className='grid gap-1 border-b border-primary/10 pb-3'>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<CalendarDays className='h-4 w-4' /> Kun
								</span>
								<p className='font-semibold'>{dayId}</p>
							</div>
							<div className='grid gap-1'>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<BookOpen className='h-4 w-4' /> Jami darslar
								</span>
								<p className='font-semibold'>
									{scheduleInfo?.totalLessons} soat dars
								</p>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* 4. Asosiy darslar ro'yxati (Timeline uslubida) */}
				<div className='md:col-span-2'>
					<Card className='shadow-sm'>
						<CardHeader className='border-b bg-muted/20 pb-4'>
							<CardTitle className='text-xl flex items-center gap-2'>
								<Clock className='h-5 w-5 text-primary' /> Dars soatlari
							</CardTitle>
						</CardHeader>
						<CardContent className='p-0'>
							{lessons.length > 0 ? (
								lessons.map((lesson, idx) => (
									<div
										key={lesson.id}
										className='flex flex-col sm:flex-row sm:items-center justify-between p-5 border-b last:border-0 hover:bg-muted/10 transition-colors'
									>
										{/* Chap qism: Tartib, Fan va Vaqt */}
										<div className='flex items-start gap-5'>
											<div className='flex flex-col items-center gap-1 mt-1'>
												<Badge
													variant='outline'
													className='h-9 w-9 rounded-full flex items-center justify-center p-0 shrink-0 bg-primary/10 text-primary text-base font-bold border-primary/20'
												>
													{lesson.order}
												</Badge>
												{/* Darslar orasidagi vertikal chiziq (Timeline effekti) */}
												{idx !== lessons.length - 1 && (
													<div className='w-px h-8 bg-border my-1 hidden sm:block'></div>
												)}
											</div>

											<div className='space-y-1.5'>
												<p className='font-bold text-lg flex items-center gap-2'>
													<BookOpen className='h-5 w-5 text-muted-foreground' />{' '}
													{lesson.subject}
												</p>
												<div className='flex items-center gap-3 text-sm text-muted-foreground'>
													<span className='flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded-md font-medium'>
														<Clock className='h-3.5 w-3.5' /> {lesson.startTime}
													</span>
													<span className='text-muted-foreground/50'>-</span>
													<span className='flex items-center gap-1.5 bg-muted px-2 py-0.5 rounded-md font-medium'>
														{lesson.endTime}
													</span>
												</div>
											</div>
										</div>

										{/* O'ng qism: O'qituvchi va Xona */}
										<div className='mt-5 sm:mt-0 sm:text-right space-y-2.5 bg-muted/30 sm:bg-transparent p-3 sm:p-0 rounded-lg'>
											<p className='text-base font-medium flex items-center sm:justify-end gap-2'>
												<User className='h-4 w-4 text-primary' />{' '}
												{lesson.teacher}
											</p>
											<p className='text-sm flex items-center sm:justify-end gap-2 text-muted-foreground'>
												<MapPin className='h-4 w-4 text-primary' /> Xona:{' '}
												<span className='font-semibold text-foreground'>
													{lesson.room}
												</span>
											</p>
										</div>
									</div>
								))
							) : (
								<div className='p-10 text-center text-muted-foreground'>
									Hozircha ushbu kun uchun hech qanday dars kiritilmagan.
								</div>
							)}
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	)
}
