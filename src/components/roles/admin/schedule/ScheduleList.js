'use client'

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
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
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	AlertCircle,
	ArrowLeft,
	BookOpen,
	CalendarDays,
	Clock,
	Edit,
	Eye,
	MoreHorizontal,
	Plus,
	Trash2,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const initialSchedule = [
	{
		day: 'Dushanba',
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Ona tili',
				teacher: 'Karimova D.',
				room: '12-xona',
			},
			{
				order: 2,
				time: '08:50 - 09:35',
				subject: 'Matematika',
				teacher: 'Aliyev B.',
				room: '12-xona',
			},
		],
	},
	{
		day: 'Seshanba',
		lessons: [
			{
				order: 1,
				time: '08:00 - 08:45',
				subject: 'Ingliz tili',
				teacher: 'Smith J.',
				room: 'Xorijiy-1',
			},
		],
	},
]

export function ScheduleList({ role, schoolId, classId }) {
	const router = useRouter()
	const [schedule, setSchedule] = useState(initialSchedule)
	const [dayToDelete, setDayToDelete] = useState(null)

	const handleClassChange = newClassId =>
		router.push(
			`/dashboards/admin/schedule/actions?action=schedule&role=${role}&school=${schoolId}&classId=${newClassId}`,
		)
	const getActionUrl = (actionType, day = '') =>
		`/dashboards/admin/schedule/actions?action=schedule&role=${role}&school=${schoolId}&classId=${classId}&${actionType}=${day}`

	const handleConfirmDelete = () => {
		if (dayToDelete) {
			setSchedule(schedule.filter(s => s.day !== dayToDelete))
			setDayToDelete(null)
		}
	}

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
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
						<span className='text-muted-foreground'>{schoolId}</span>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{classId} sinfi</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col gap-4 sm:flex-row sm:items-center justify-between border-b pb-6'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => router.push('/dashboards/admin/schedule')}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-3xl font-bold tracking-tight'>Dars jadvali</h2>
						<p className='text-muted-foreground mt-1'>
							Maktab: <strong className='text-foreground'>{schoolId}</strong>
						</p>
					</div>
				</div>
				<Button
					onClick={() => router.push(getActionUrl('create', 'true'))}
					className='gap-2 shadow-sm'
				>
					<Plus className='h-4 w-4' /> Yangi jadval
				</Button>
			</div>

			<div className='flex items-center gap-3 p-4 rounded-xl border bg-card shadow-sm'>
				<span className='text-sm font-medium text-muted-foreground'>
					Sinfni tanlang:
				</span>
				<Select value={classId} onValueChange={handleClassChange}>
					<SelectTrigger className='w-[180px]'>
						<SelectValue />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='1-A'>1-"A" sinfi</SelectItem>
						<SelectItem value='5-B'>5-"B" sinfi</SelectItem>
						<SelectItem value='11-A'>11-"A" sinfi</SelectItem>
					</SelectContent>
				</Select>
			</div>

			<div className='grid gap-6 md:grid-cols-2'>
				{schedule.map(dayData => (
					<div
						key={dayData.day}
						className='rounded-xl border bg-card shadow-sm overflow-hidden'
					>
						<div className='flex items-center justify-between bg-muted/50 p-4 border-b'>
							<h3 className='font-bold text-lg flex items-center gap-2'>
								<CalendarDays className='h-5 w-5 text-primary' /> {dayData.day}
							</h3>
							<DropdownMenu>
								<DropdownMenuTrigger asChild>
									<Button variant='ghost' size='icon'>
										<MoreHorizontal className='h-4 w-4' />
									</Button>
								</DropdownMenuTrigger>
								<DropdownMenuContent align='end'>
									<DropdownMenuItem
										onClick={() =>
											router.push(getActionUrl('view', dayData.day))
										}
									>
										<Eye className='mr-2 h-4 w-4' /> Ko'rish
									</DropdownMenuItem>
									<DropdownMenuItem
										onClick={() =>
											router.push(getActionUrl('edit', dayData.day))
										}
									>
										<Edit className='mr-2 h-4 w-4' /> Tahrirlash
									</DropdownMenuItem>
									<DropdownMenuSeparator />
									<DropdownMenuItem
										className='text-destructive'
										onClick={() => setDayToDelete(dayData.day)}
									>
										<Trash2 className='mr-2 h-4 w-4' /> Tozalash
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
						<div className='p-0'>
							{dayData.lessons.map((lesson, idx) => (
								<div
									key={idx}
									className='flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b last:border-0 hover:bg-muted/30'
								>
									<div className='flex items-start gap-4'>
										<Badge
											variant='outline'
											className='h-7 w-7 rounded-full flex items-center justify-center p-0 shrink-0 bg-primary/5 text-primary border-primary/20'
										>
											{lesson.order}
										</Badge>
										<div className='space-y-1'>
											<p className='font-semibold flex items-center gap-2'>
												<BookOpen className='h-4 w-4 text-muted-foreground' />{' '}
												{lesson.subject}
											</p>
											<p className='text-xs text-muted-foreground flex items-center gap-1.5'>
												<Clock className='h-3.5 w-3.5' /> {lesson.time}
											</p>
										</div>
									</div>
									<div className='mt-3 sm:mt-0 sm:text-right space-y-1'>
										<p className='text-sm font-medium flex items-center sm:justify-end gap-1.5'>
											<User className='h-3.5 w-3.5 text-muted-foreground' />{' '}
											{lesson.teacher}
										</p>
										<p className='text-xs text-muted-foreground'>
											Xona:{' '}
											<span className='font-medium text-foreground'>
												{lesson.room}
											</span>
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
				))}
			</div>

			<AlertDialog
				open={!!dayToDelete}
				onOpenChange={open => !open && setDayToDelete(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle className='flex items-center gap-2 text-destructive'>
							<AlertCircle className='h-5 w-5' /> Tasdiqlang
						</AlertDialogTitle>
						<AlertDialogDescription>
							Haqiqatan ham <strong>{classId}</strong> sinfining{' '}
							<strong>{dayToDelete}</strong> kungi dars jadvalini tozalab
							tashlamoqchimisiz?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Bekor qilish</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleConfirmDelete}
							className='bg-destructive hover:bg-destructive/90 text-white'
						>
							Ha, tozalansin
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
