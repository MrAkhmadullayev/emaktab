'use client'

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
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import {
	ArrowLeft,
	BookOpen,
	Check,
	ChevronsUpDown,
	Clock,
	MapPin,
	Plus,
	Save,
	Trash2,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const WEEK_DAYS = [
	'Dushanba',
	'Seshanba',
	'Chorshanba',
	'Payshanba',
	'Juma',
	'Shanba',
]
const SUBJECTS = [
	'Matematika',
	'Ona tili',
	'Fizika',
	'Kimyo',
	'Tarix',
	'Ingliz tili',
]
const TEACHERS = ['Aliyev B.', 'Karimova D.', 'Smith J.', 'Valiyev A.']
const ROOMS = ['12-xona', '14-xona', 'Sport zal', 'Xorijiy-1', 'Laboratoriya']

// Qidiruvli Select
function SearchableSelect({ options, value, onChange, placeholder }) {
	const [open, setOpen] = useState(false)
	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					variant='outline'
					role='combobox'
					aria-expanded={open}
					className='w-full justify-between font-normal'
				>
					{value ? (
						options.find(opt => opt === value)
					) : (
						<span className='text-muted-foreground'>{placeholder}</span>
					)}
					<ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
				</Button>
			</PopoverTrigger>
			<PopoverContent className='w-[200px] p-0' align='start'>
				<Command>
					<CommandInput placeholder='Qidirish...' />
					<CommandList>
						<CommandEmpty>Topilmadi.</CommandEmpty>
						<CommandGroup>
							{options.map(opt => (
								<CommandItem
									key={opt}
									value={opt}
									onSelect={val => {
										onChange(val === value ? '' : val)
										setOpen(false)
									}}
								>
									<Check
										className={cn(
											'mr-2 h-4 w-4',
											value === opt ? 'opacity-100' : 'opacity-0',
										)}
									/>
									{opt}
								</CommandItem>
							))}
						</CommandGroup>
					</CommandList>
				</Command>
			</PopoverContent>
		</Popover>
	)
}

export function CreateSchedulePage({ classId }) {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)

	const [scheduleData, setScheduleData] = useState({
		classId: classId,
		day: '',
		shift: '',
	})
	const [lessons, setLessons] = useState([
		{
			id: Date.now(),
			order: '1',
			startTime: '',
			endTime: '',
			subject: '',
			teacher: '',
			room: '',
		},
	])

	const addLesson = () => {
		const maxOrder = Math.max(...lessons.map(l => Number(l.order)), 0)
		const nextOrder = maxOrder < 7 ? (maxOrder + 1).toString() : '1'
		setLessons(prev =>
			[
				...prev,
				{
					id: Date.now(),
					order: nextOrder,
					startTime: '',
					endTime: '',
					subject: '',
					teacher: '',
					room: '',
				},
			].sort((a, b) => Number(a.order) - Number(b.order)),
		)
	}

	const removeLesson = id => setLessons(lessons.filter(l => l.id !== id))

	const updateLesson = (id, field, value) => {
		setLessons(prev => {
			const updated = prev.map(l =>
				l.id === id ? { ...l, [field]: value } : l,
			)
			if (field === 'order')
				return updated.sort((a, b) => Number(a.order) - Number(b.order))
			return updated
		})
	}

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 1000))
		alert(`Jadval saqlandi!`)
		router.push(`/dashboards/director/schedule?classId=${scheduleData.classId}`)
	}

	return (
		<div className='flex flex-col gap-8 max-w-6xl mx-auto pb-10 w-full'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink
							href={`/dashboards/director/schedule?classId=${classId}`}
						>
							Dars jadvallari
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Yangi jadval</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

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
						Yangi kun jadvalini tuzish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Sinf: <strong className='text-foreground'>{classId}</strong>
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='text-xl'>Asosiy parametrlar</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-3'>
						<div className='space-y-2'>
							<Label>Sinf</Label>
							<Input
								value={scheduleData.classId}
								disabled
								className='bg-muted font-semibold text-muted-foreground'
							/>
						</div>
						<div className='space-y-2'>
							<Label>Hafta kuni *</Label>
							<Select
								required
								value={scheduleData.day}
								onValueChange={v =>
									setScheduleData({ ...scheduleData, day: v })
								}
							>
								<SelectTrigger>
									<SelectValue placeholder='Kunni tanlang' />
								</SelectTrigger>
								<SelectContent>
									{WEEK_DAYS.map(d => (
										<SelectItem key={d} value={d}>
											{d}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
						<div className='space-y-2'>
							<Label>Smena *</Label>
							<Select
								required
								value={scheduleData.shift}
								onValueChange={v =>
									setScheduleData({ ...scheduleData, shift: v })
								}
							>
								<SelectTrigger>
									<SelectValue placeholder='Smenani tanlang' />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value='1'>1-smena (Ertalabki)</SelectItem>
									<SelectItem value='2'>2-smena (Tushdan keyin)</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</CardContent>
				</Card>

				<Card className='shadow-sm'>
					<CardHeader className='flex flex-row items-center justify-between border-b pb-4 mb-4'>
						<div>
							<CardTitle className='text-xl'>Dars soatlari</CardTitle>
						</div>
						<Button
							type='button'
							onClick={addLesson}
							variant='outline'
							className='gap-2'
						>
							<Plus className='h-4 w-4' /> Dars qo'shish
						</Button>
					</CardHeader>
					<CardContent className='space-y-4'>
						{lessons.map(lesson => (
							<div
								key={lesson.id}
								className='flex flex-col lg:flex-row gap-4 lg:items-end bg-muted/20 p-4 rounded-lg border'
							>
								<div className='space-y-2 w-full lg:w-[100px]'>
									<Label className='text-xs text-muted-foreground flex items-center gap-1'>
										Dars soati
									</Label>
									<Select
										value={lesson.order}
										onValueChange={v => updateLesson(lesson.id, 'order', v)}
									>
										<SelectTrigger className='font-semibold text-primary bg-primary/5 border-primary/20'>
											<SelectValue />
										</SelectTrigger>
										<SelectContent>
											{[1, 2, 3, 4, 5, 6, 7].map(num => (
												<SelectItem key={num} value={num.toString()}>
													{num}-soat
												</SelectItem>
											))}
										</SelectContent>
									</Select>
								</div>

								<div className='flex gap-2 w-full lg:w-auto'>
									<div className='space-y-2'>
										<Label className='text-xs text-muted-foreground flex items-center gap-1'>
											<Clock className='h-3 w-3' /> Boshlash
										</Label>
										<Input
											required
											type='time'
											value={lesson.startTime}
											onChange={e =>
												updateLesson(lesson.id, 'startTime', e.target.value)
											}
										/>
									</div>
									<div className='space-y-2'>
										<Label className='text-xs text-muted-foreground flex items-center gap-1'>
											<Clock className='h-3 w-3' /> Tugash
										</Label>
										<Input
											required
											type='time'
											value={lesson.endTime}
											onChange={e =>
												updateLesson(lesson.id, 'endTime', e.target.value)
											}
										/>
									</div>
								</div>

								<div className='space-y-2 flex-1 w-full'>
									<Label className='text-xs text-muted-foreground flex items-center gap-1'>
										<BookOpen className='h-3 w-3' /> Fan
									</Label>
									<SearchableSelect
										options={SUBJECTS}
										value={lesson.subject}
										onChange={v => updateLesson(lesson.id, 'subject', v)}
										placeholder='Fanni tanlang...'
									/>
								</div>
								<div className='space-y-2 flex-1 w-full'>
									<Label className='text-xs text-muted-foreground flex items-center gap-1'>
										<User className='h-3 w-3' /> O'qituvchi
									</Label>
									<SearchableSelect
										options={TEACHERS}
										value={lesson.teacher}
										onChange={v => updateLesson(lesson.id, 'teacher', v)}
										placeholder="O'qituvchini tanlang..."
									/>
								</div>
								<div className='space-y-2 flex-1 w-full'>
									<Label className='text-xs text-muted-foreground flex items-center gap-1'>
										<MapPin className='h-3 w-3' /> Xona
									</Label>
									<SearchableSelect
										options={ROOMS}
										value={lesson.room}
										onChange={v => updateLesson(lesson.id, 'room', v)}
										placeholder='Xonani tanlang...'
									/>
								</div>

								{lessons.length > 1 && (
									<Button
										type='button'
										variant='ghost'
										size='icon'
										onClick={() => removeLesson(lesson.id)}
										className='text-destructive hover:bg-destructive/10 mt-6 lg:mt-0'
									>
										<Trash2 className='h-4 w-4' />
									</Button>
								)}
							</div>
						))}
					</CardContent>
				</Card>

				<div className='flex justify-end gap-4 pt-4 border-t'>
					<Button type='button' variant='ghost' onClick={() => router.back()}>
						Bekor qilish
					</Button>
					<Button
						type='submit'
						className='gap-2 shadow-md'
						disabled={isSubmitting}
					>
						<Save className='h-4 w-4' />{' '}
						{isSubmitting ? 'Saqlanmoqda...' : 'Jadvalni saqlash'}
					</Button>
				</div>
			</form>
		</div>
	)
}
