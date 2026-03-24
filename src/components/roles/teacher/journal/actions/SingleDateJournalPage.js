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
import { Label } from '@/components/ui/label'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'
import {
	ArrowLeft,
	BookOpen,
	Check,
	ChevronDown,
	Clock,
	Save,
	Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

// Demo Ma'lumotlar
const INITIAL_STUDENTS = [
	{ id: 1, name: 'Rustamov Umid', attendance: true, grade: '9' },
	{ id: 2, name: 'Olimova Zarina', attendance: true, grade: '' },
	{ id: 3, name: 'Aliyev Botir', attendance: false, grade: '' },
	{ id: 4, name: 'Karimova Sevara', attendance: null, grade: '' }, // null = belgilanmagan
]

export function SingleDateJournalPage({ classId, subject, date }) {
	const router = useRouter()
	const [students, setStudents] = useState([])
	const [topic, setTopic] = useState('')
	const [homework, setHomework] = useState('')
	const [isSaving, setIsSaving] = useState(false)

	// Ma'lumotlarni yuklash (Simulyatsiya)
	useEffect(() => {
		setStudents(INITIAL_STUDENTS)
		setTopic('Tenglamalar sistemasi')
		setHomework('12-15 misollar')
	}, [])

	// Davomatni o'zgartirish: Belgilanmagan -> Bor(Ko'k) -> Yo'q(Qizil) -> Belgilanmagan
	const toggleAttendance = id => {
		setStudents(prev =>
			prev.map(s => {
				if (s.id === id) {
					let nextState =
						s.attendance === null ? true : s.attendance === true ? false : null
					return { ...s, attendance: nextState }
				}
				return s
			}),
		)
	}

	// Baho qo'yish
	const setGrade = (id, val) => {
		setStudents(prev =>
			prev.map(s => {
				if (s.id === id) return { ...s, grade: val === 'clear' ? '' : val }
				return s
			}),
		)
	}

	const handleSave = async () => {
		setIsSaving(true)
		await new Promise(res => setTimeout(res, 800))
		setIsSaving(false)
		alert(`${date} sanasi uchun ma'lumotlar saqlandi!`)
		// Saqlab bo'lgach orqaga qaytishi mumkin yoki shu yerda qoladi
	}

	// Chiroyli Baho Klaviaturasi
	const GradeKeypad = ({ studentId, currentGrade }) => (
		<div className='p-2 w-[220px]'>
			<div className='text-center text-xs font-semibold text-muted-foreground mb-3 pb-2 border-b'>
				Baho qo'yish
			</div>
			<div className='grid grid-cols-5 gap-2'>
				{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
					<Button
						key={num}
						variant={currentGrade === num.toString() ? 'default' : 'outline'}
						className={`h-9 w-full p-0 font-bold ${currentGrade === num.toString() ? 'bg-primary' : 'hover:bg-primary/10 hover:text-primary border-primary/20'}`}
						onClick={() => setGrade(studentId, num.toString())}
					>
						{num}
					</Button>
				))}
			</div>
			<Button
				variant='ghost'
				className='w-full mt-3 text-destructive hover:bg-destructive/10 hover:text-destructive h-8 text-xs'
				onClick={() => setGrade(studentId, 'clear')}
			>
				Bahoni o'chirish
			</Button>
		</div>
	)

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto pb-10 w-full'>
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
						<BreadcrumbLink href='/dashboards/teacher/journal'>
							Jurnal
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink
							href={`/dashboards/teacher/journal/actions?classId=${classId}&subject=${subject}`}
						>
							{classId} sinfi
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{date}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* Header */}
			<div className='flex items-center justify-between border-b pb-4'>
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
						<h2 className='text-2xl font-bold tracking-tight text-primary flex items-center gap-2'>
							<Clock className='h-6 w-6' /> {date}{' '}
							<span className='text-foreground/80 font-medium'>
								| {classId} sinfi
							</span>
						</h2>
						<p className='text-sm text-muted-foreground mt-1 flex items-center gap-2'>
							<BookOpen className='h-3.5 w-3.5' /> {subject} fani darsi
						</p>
					</div>
				</div>
				<Button
					onClick={handleSave}
					disabled={isSaving}
					className='gap-2 shadow-md bg-primary'
				>
					<Save className='h-4 w-4' /> {isSaving ? 'Saqlanmoqda...' : 'Saqlash'}
				</Button>
			</div>

			<div className='grid gap-6 lg:grid-cols-3'>
				{/* CHAP TOMON: O'quvchilar ro'yxati (2ta ustunni egallaydi) */}
				<div className='lg:col-span-2 space-y-4'>
					<Card className='shadow-sm border-border/50'>
						<CardHeader className='bg-muted/20 border-b py-4'>
							<CardTitle className='text-lg flex items-center justify-between'>
								<span className='flex items-center gap-2'>
									<Users className='h-5 w-5 text-primary' /> Davomat va Baho
								</span>
								<div className='flex gap-4 text-xs font-medium text-muted-foreground'>
									<span className='flex items-center gap-1'>
										<div className='h-3 w-3 rounded bg-red-500'></div> Yo'q
									</span>
									<span className='flex items-center gap-1'>
										<div className='h-3 w-3 rounded bg-blue-500'></div> Bor
									</span>
								</div>
							</CardTitle>
						</CardHeader>
						<CardContent className='p-0'>
							<div className='overflow-x-auto'>
								<table className='w-full text-sm text-left'>
									<thead className='text-xs uppercase bg-muted/30 text-muted-foreground'>
										<tr>
											<th className='px-4 py-3 border-b font-semibold'>T/R</th>
											<th className='px-4 py-3 border-b font-semibold w-full'>
												O'quvchi F.I.O
											</th>
											<th className='px-4 py-3 border-b text-center min-w-[120px]'>
												Davomat
											</th>
											<th className='px-4 py-3 border-b text-center min-w-[120px]'>
												Baho
											</th>
										</tr>
									</thead>
									<tbody>
										{students.map((student, idx) => (
											<tr
												key={student.id}
												className='border-b last:border-0 hover:bg-muted/10 transition-colors'
											>
												<td className='px-4 py-3 text-muted-foreground'>
													{idx + 1}
												</td>
												<td className='px-4 py-3 font-medium'>
													{student.name}
												</td>

												{/* DAVOMAT TUGMASI */}
												<td className='px-4 py-2 text-center border-l bg-muted/5'>
													<button
														onClick={() => toggleAttendance(student.id)}
														className={`mx-auto h-9 w-14 rounded-md transition-all flex items-center justify-center border shadow-sm font-bold
                              ${
																student.attendance === true
																	? 'bg-blue-500 text-white border-blue-600'
																	: student.attendance === false
																		? 'bg-red-500 text-white border-red-600'
																		: 'bg-background hover:bg-muted text-muted-foreground border-dashed'
															}`}
													>
														{student.attendance === true && (
															<Check className='h-5 w-5' />
														)}
														{student.attendance === false && 'DQ'}
														{student.attendance === null && '-'}
													</button>
												</td>

												{/* BAHO QO'YISH TUGMASI */}
												<td className='px-4 py-2 text-center border-l bg-muted/5'>
													<Popover>
														<PopoverTrigger asChild>
															<button
																className={`mx-auto h-9 w-14 rounded-md transition-all flex items-center justify-center border font-bold shadow-sm outline-none
                                ${student.grade ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-background hover:bg-muted text-muted-foreground border-dashed'}`}
															>
																{student.grade ? (
																	student.grade
																) : (
																	<ChevronDown className='h-4 w-4 opacity-50' />
																)}
															</button>
														</PopoverTrigger>
														<PopoverContent
															className='w-auto p-0 border-primary/20 shadow-xl'
															align='end'
														>
															<GradeKeypad
																studentId={student.id}
																currentGrade={student.grade}
															/>
														</PopoverContent>
													</Popover>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* O'NG TOMON: Mavzu va Vazifa */}
				<div className='space-y-6'>
					<Card className='shadow-sm border-primary/20 bg-primary/5'>
						<CardHeader className='border-b border-primary/10 pb-4'>
							<CardTitle className='text-lg flex items-center gap-2'>
								<BookOpen className='h-5 w-5 text-primary' /> Dars ma'lumoti
							</CardTitle>
						</CardHeader>
						<CardContent className='pt-6 space-y-6'>
							<div className='space-y-2'>
								<Label className='text-sm font-semibold flex items-center gap-2'>
									<BookOpen className='h-4 w-4 text-primary' /> O'tilgan mavzu
								</Label>
								<Textarea
									placeholder='Mavzuni kiriting...'
									className='resize-none min-h-[80px] bg-background'
									value={topic}
									onChange={e => setTopic(e.target.value)}
								/>
							</div>

							<div className='space-y-2'>
								<Label className='text-sm font-semibold flex items-center gap-2'>
									<Clock className='h-4 w-4 text-primary' /> Uy vazifasi
								</Label>
								<Textarea
									placeholder='Vazifalarni batafsil yozing...'
									className='resize-none min-h-[100px] bg-background'
									value={homework}
									onChange={e => setHomework(e.target.value)}
								/>
							</div>
						</CardContent>
					</Card>

					<div className='bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex items-start gap-3'>
						<div className='h-8 w-8 rounded-full bg-amber-500/20 flex items-center justify-center shrink-0'>
							<Clock className='h-4 w-4 text-amber-600' />
						</div>
						<div>
							<h4 className='font-semibold text-amber-700 text-sm'>Eslatma</h4>
							<p className='text-xs text-amber-600/80 mt-1 leading-relaxed'>
								Ushbu sanadagi o'zgarishlarni saqlashni unutmang. Davomat
								o'quvchilar ota-onasiga to'g'ridan-to'g'ri xabarnoma orqali
								yetkaziladi.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
