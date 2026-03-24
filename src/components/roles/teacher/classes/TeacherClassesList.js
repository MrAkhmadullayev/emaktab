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
	Eye,
	GraduationCap,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

// Demo Ma'lumotlar (Faqat shu o'qituvchi rahbar bo'lgan sinflar)
const myClasses = [
	{ id: '11-A', shift: '1', studentsCount: 28, room: '12-xona' },
]

export function TeacherClassesList() {
	const router = useRouter()

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
			{/* Navigatsiya */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/teacher'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Mening sinflarim</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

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
							Sinf rahbarligi
						</h2>
						<p className='text-muted-foreground mt-1'>
							O'zingiz rahbarlik qiladigan sinflar ro'yxati va ma'lumotlari.
						</p>
					</div>
				</div>
			</div>

			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
				{myClasses.length > 0 ? (
					myClasses.map(cls => (
						<Card
							key={cls.id}
							className='shadow-sm border-border/50 hover:shadow-md transition-shadow'
						>
							<CardHeader className='bg-primary/5 border-b pb-4'>
								<CardTitle className='flex items-center justify-between text-2xl font-bold text-primary'>
									<span className='flex items-center gap-2'>
										<BookOpen className='h-6 w-6' /> {cls.id}
									</span>
									<Badge
										variant='outline'
										className='text-sm bg-background border-primary/20'
									>
										{cls.shift}-smena
									</Badge>
								</CardTitle>
							</CardHeader>
							<CardContent className='pt-6 space-y-4'>
								<div className='flex items-center justify-between text-sm'>
									<span className='text-muted-foreground flex items-center gap-2'>
										<GraduationCap className='h-4 w-4' /> O'quvchilar:
									</span>
									<span className='font-semibold'>
										{cls.studentsCount} nafar
									</span>
								</div>
								<div className='flex items-center justify-between text-sm border-b pb-4'>
									<span className='text-muted-foreground flex items-center gap-2'>
										<CalendarDays className='h-4 w-4' /> Biriktirilgan xona:
									</span>
									<span className='font-semibold'>{cls.room}</span>
								</div>
								<Button
									className='w-full gap-2 shadow-sm'
									onClick={() =>
										router.push(
											`/dashboards/teacher/classes/actions?view=${cls.id}`,
										)
									}
								>
									<Eye className='h-4 w-4' /> Sinfga kirish
								</Button>
							</CardContent>
						</Card>
					))
				) : (
					<div className='col-span-full p-10 text-center border rounded-xl bg-muted/10 border-dashed'>
						<BookOpen className='h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50' />
						<h3 className='font-medium text-lg'>Sinf rahbarligi yo'q</h3>
						<p className='text-muted-foreground mt-1'>
							Sizga hozircha birorta sinf biriktirilmagan.
						</p>
					</div>
				)}
			</div>
		</div>
	)
}
