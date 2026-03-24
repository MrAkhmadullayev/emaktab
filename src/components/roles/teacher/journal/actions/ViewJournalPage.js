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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	ResizableHandle,
	ResizablePanel,
	ResizablePanelGroup,
} from '@/components/ui/resizable'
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
	Check,
	Clock,
	Maximize2,
	Save,
	Users,
	X,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

// Demo Ma'lumotlar
const DATES = ['01.03', '03.03', '05.03', '08.03', '10.03', '12.03', '15.03']
const INITIAL_STUDENTS = [
	{
		id: 1,
		name: 'Rustamov Umid',
		attendance: { '01.03': true, '03.03': false },
		grades: { '01.03': '9', '05.03': '10' },
	},
	{
		id: 2,
		name: 'Olimova Zarina',
		attendance: { '01.03': true, '03.03': true },
		grades: { '01.03': '8', '03.03': '9' },
	},
	{ id: 3, name: 'Aliyev Botir', attendance: {}, grades: {} },
	{
		id: 4,
		name: 'Karimova Sevara',
		attendance: { '01.03': false },
		grades: {},
	},
]
const INITIAL_TOPICS = [
	{ date: '01.03', topic: 'Tenglamalar sistemasi', homework: '12-15 misollar' },
	{ date: '03.03', topic: 'Kvadrat tenglamalar', homework: '20-25 misollar' },
	{ date: '05.03', topic: '', homework: '' },
]

export function ViewJournalPage({ classId, subject }) {
	const router = useRouter()
	const [students, setStudents] = useState(INITIAL_STUDENTS)
	const [topics, setTopics] = useState(INITIAL_TOPICS)
	const [isFullScreen, setIsFullScreen] = useState(false) // Sidebar ni yo'qotish (visual effect) uchun state

	// Davomatni bosganda o'zgartirish (Yo'q = Qizil, Bor = Ko'k)
	const toggleAttendance = (studentId, date) => {
		setStudents(prev =>
			prev.map(s => {
				if (s.id === studentId) {
					// Hozirgi holat: true (bor), false (yo'q), undefined (belgilanmagan)
					const current = s.attendance[date]
					// Mantiq: belgilanmagan -> yo'q (false) -> bor (true) -> belgilanmagan
					let nextState =
						current === undefined ? false : current === false ? true : undefined
					return { ...s, attendance: { ...s.attendance, [date]: nextState } }
				}
				return s
			}),
		)
	}

	// Baho qo'yish (1 dan 10 gacha)
	const setGrade = (studentId, date, val) => {
		setStudents(prev =>
			prev.map(s => {
				if (s.id === studentId) {
					// Baho o'chirilishi ham mumkin (val === 'clear')
					const newGrades = { ...s.grades }
					if (val === 'clear') delete newGrades[date]
					else newGrades[date] = val
					return { ...s, grades: newGrades }
				}
				return s
			}),
		)
	}

	// Mavzu va vazifalarni saqlash
	const updateTopic = (date, field, value) => {
		setTopics(prev => {
			const existing = prev.find(t => t.date === date)
			if (existing)
				return prev.map(t => (t.date === date ? { ...t, [field]: value } : t))
			return [
				...prev,
				{
					date,
					topic: field === 'topic' ? value : '',
					homework: field === 'homework' ? value : '',
				},
			]
		})
	}

	// Sahifani to'liq ekranga yoyish
	const toggleFullScreen = () => {
		setIsFullScreen(!isFullScreen)
		// Agar dasturda global Sidebar state bo'lsa, shu yerda uni yopish funksiyasini chaqirish mumkin.
	}

	return (
		// Agar to'liq ekran rejimi bo'lsa, z-index orqali hamma narsani yopib butun ekranni egallaydi
		<div
			className={`flex flex-col gap-4 mx-auto w-full transition-all ${isFullScreen ? 'fixed inset-0 z-50 bg-background p-4 md:p-6' : 'max-w-[1400px] pb-10'}`}
		>
			{!isFullScreen && (
				<Breadcrumb className='mb-2'>
					<BreadcrumbList>
						<BreadcrumbItem>
							<BreadcrumbLink href='/dashboards/teacher'>
								Bosh sahifa
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbLink href='/dashboards/teacher/journal'>
								Elektron Jurnal
							</BreadcrumbLink>
						</BreadcrumbItem>
						<BreadcrumbSeparator />
						<BreadcrumbItem>
							<BreadcrumbPage>{classId} sinfi</BreadcrumbPage>
						</BreadcrumbItem>
					</BreadcrumbList>
				</Breadcrumb>
			)}

			{/* Header */}
			<div className='flex items-center justify-between border-b pb-4'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => (isFullScreen ? toggleFullScreen() : router.back())}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-2xl font-bold tracking-tight'>
							{classId} sinfi - {subject}
						</h2>
						<div className='flex items-center gap-2 mt-1'>
							<Badge variant='secondary' className='font-normal text-xs'>
								Jurnal va davomat
							</Badge>
						</div>
					</div>
				</div>
				<div className='flex items-center gap-3'>
					<Button
						variant='outline'
						className='gap-2 hidden sm:flex'
						onClick={toggleFullScreen}
					>
						<Maximize2 className='h-4 w-4' />{' '}
						{isFullScreen ? 'Oddiy holat' : "To'liq ekran"}
					</Button>
					<Button className='gap-2 shadow-sm bg-primary'>
						<Save className='h-4 w-4' /> Saqlash
					</Button>
				</div>
			</div>

			{/* Resizable Panel (Ekranni bo'lish) */}
			<div className='flex-1 min-h-[500px] border rounded-xl overflow-hidden shadow-sm bg-card'>
				<ResizablePanelGroup direction='horizontal'>
					{/* CHAP USTUN: O'quvchilar, Davomat va Baholar */}
					<ResizablePanel
						defaultSize={70}
						minSize={50}
						className='flex flex-col'
					>
						<div className='p-3 border-b bg-muted/20 flex items-center justify-between'>
							<h3 className='font-semibold text-sm flex items-center gap-2'>
								<Users className='h-4 w-4 text-primary' /> O'quvchilar ro'yxati
								va baholar
							</h3>
							<div className='flex gap-4 text-xs font-medium text-muted-foreground'>
								<span className='flex items-center gap-1'>
									<div className='h-3 w-3 rounded-sm bg-red-500'></div> -
									Sababsiz yo'q
								</span>
								<span className='flex items-center gap-1'>
									<div className='h-3 w-3 rounded-sm bg-blue-500'></div> -
									Darsda bor
								</span>
							</div>
						</div>

						{/* O'ngga skroll bo'ladigan murakkab jadval */}
						<div className='flex-1 overflow-auto relative custom-scrollbar'>
							<table className='w-full text-sm text-left border-collapse'>
								{/* ... oldingi kodlar ... */}
								<thead className='text-xs uppercase bg-muted/50 text-muted-foreground sticky top-0 z-20 shadow-sm'>
									<tr>
										<th
											rowSpan='2'
											className='border px-4 py-2 font-semibold bg-muted/50 sticky left-0 z-30 min-w-[200px] shadow-[1px_0_0_hsl(var(--border))]'
										>
											F.I.O
										</th>
										{DATES.map(date => (
											<th
												key={date}
												colSpan='2'
												className='border p-0 text-center min-w-[90px] hover:bg-primary/10 transition-colors'
											>
												{/* SANA TUGMASI (ACTION URL) */}
												<button
													onClick={() =>
														router.push(
															`/dashboards/teacher/journal/actions?classId=${classId}&subject=${subject}&date=${date}`,
														)
													}
													className='w-full h-full py-2 text-primary font-bold hover:underline'
												>
													{date}
												</button>
											</th>
										))}
									</tr>
									<tr>
										{DATES.map(date => (
											<th
												key={`sub-${date}`}
												colSpan='2'
												className='p-0 border-b'
											>
												<div className='flex w-full'>
													<div
														className='w-1/2 border-r px-1 py-1 text-center bg-muted/30'
														title='Davomat'
													>
														D
													</div>
													<div
														className='w-1/2 px-1 py-1 text-center bg-muted/30'
														title='Baho'
													>
														B
													</div>
												</div>
											</th>
										))}
									</tr>
								</thead>
								{/* ... qolgan kodlar ... */}
								<tbody>
									{students.map((student, idx) => (
										<tr
											key={student.id}
											className='border-b hover:bg-muted/10 transition-colors'
										>
											<td className='border px-4 py-2 font-medium bg-card sticky left-0 z-10 shadow-[1px_0_0_hsl(var(--border))] truncate max-w-[200px]'>
												{idx + 1}. {student.name}
											</td>

											{DATES.map(date => {
												const isPresent = student.attendance[date]
												const grade = student.grades[date] || ''

												return (
													<td
														key={`${student.id}-${date}`}
														className='border p-0'
													>
														<div className='flex w-full h-full items-center'>
															{/* Davomat Toggle */}
															<div className='w-1/2 h-full border-r flex items-center justify-center p-1'>
																<button
																	onClick={() =>
																		toggleAttendance(student.id, date)
																	}
																	className={`h-7 w-7 rounded-md transition-all flex items-center justify-center border shadow-sm ${
																		isPresent === true
																			? 'bg-blue-500 text-white border-blue-600'
																			: isPresent === false
																				? 'bg-red-500 text-white border-red-600'
																				: 'bg-background hover:bg-muted text-transparent'
																	}`}
																>
																	{isPresent === true && (
																		<Check className='h-4 w-4' />
																	)}
																	{isPresent === false && (
																		<X className='h-4 w-4' />
																	)}
																</button>
															</div>

															{/* Baho Select */}
															<div className='w-1/2 h-full flex items-center justify-center p-1'>
																<Select
																	value={grade}
																	onValueChange={val =>
																		setGrade(student.id, date, val)
																	}
																>
																	<SelectTrigger
																		className={`h-7 w-9 p-0 flex justify-center text-xs font-bold border-none shadow-none focus:ring-0 ${grade ? 'text-primary bg-primary/10 rounded' : 'text-muted-foreground'}`}
																	>
																		<SelectValue placeholder='-' />
																	</SelectTrigger>
																	<SelectContent className='min-w-[50px]'>
																		<SelectItem
																			value='clear'
																			className='text-destructive text-xs'
																		>
																			O'chirish
																		</SelectItem>
																		{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
																			num => (
																				<SelectItem
																					key={num}
																					value={num.toString()}
																					className='justify-center text-xs'
																				>
																					{num}
																				</SelectItem>
																			),
																		)}
																	</SelectContent>
																</Select>
															</div>
														</div>
													</td>
												)
											})}
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</ResizablePanel>

					<ResizableHandle className='w-1.5 bg-border hover:bg-primary/50 transition-colors' />

					{/* O'NG USTUN: Mavzular va Vazifalar */}
					<ResizablePanel
						defaultSize={30}
						minSize={20}
						className='flex flex-col bg-muted/10 border-l'
					>
						<div className='p-3 border-b bg-muted/20'>
							<h3 className='font-semibold text-sm flex items-center gap-2'>
								<BookOpen className='h-4 w-4 text-primary' /> Dars mavzulari va
								vazifalar
							</h3>
						</div>
						<div className='flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar'>
							{DATES.map(date => {
								const topicData = topics.find(t => t.date === date) || {
									topic: '',
									homework: '',
								}

								return (
									<div
										key={`topic-${date}`}
										className='bg-card border rounded-lg p-3 shadow-sm space-y-3 relative'
									>
										<div className='absolute top-0 right-0 rounded-bl-lg rounded-tr-lg bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary border-b border-l border-primary/20'>
											{date}
										</div>
										<div className='space-y-1.5 pt-2'>
											<Label className='text-xs text-muted-foreground flex items-center gap-1'>
												<BookOpen className='h-3 w-3' /> Mavzu
											</Label>
											<Input
												placeholder='Mavzuni kiriting...'
												className='h-8 text-sm'
												value={topicData.topic}
												onChange={e =>
													updateTopic(date, 'topic', e.target.value)
												}
											/>
										</div>
										<div className='space-y-1.5'>
											<Label className='text-xs text-muted-foreground flex items-center gap-1'>
												<Clock className='h-3 w-3' /> Uy vazifasi
											</Label>
											<Input
												placeholder='Vazifa...'
												className='h-8 text-sm bg-muted/50'
												value={topicData.homework}
												onChange={e =>
													updateTopic(date, 'homework', e.target.value)
												}
											/>
										</div>
									</div>
								)
							})}
						</div>
					</ResizablePanel>
				</ResizablePanelGroup>
			</div>
		</div>
	)
}
