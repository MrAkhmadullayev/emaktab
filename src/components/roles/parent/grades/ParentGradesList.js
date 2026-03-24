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
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import {
	Tooltip,
	TooltipContent,
	TooltipProvider,
	TooltipTrigger,
} from '@/components/ui/tooltip'
import {
	ArrowLeft,
	BookOpen,
	CheckCircle2,
	Clock,
	GraduationCap,
	Info,
	ShieldCheck,
	Star,
	TrendingUp,
	XCircle,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

// --- Demo Ma'lumotlar (Farzandlar kesimida) ---
const CHILDREN_GRADES_DATA = {
	'child-1': {
		id: 'child-1',
		name: 'Rustamov Umid',
		class: '11-A',
		gpa: '4.8',
		absencesCount: 1,
		status: "A'lochi",
		subjects: [
			{
				id: 1,
				subject: 'Matematika',
				teacher: 'Aliyev Botir',
				average: 4.8,
				grades: [
					{ id: 101, date: '01.03', value: 5, topic: 'Tenglamalar sistemasi' },
					{ id: 102, date: '05.03', value: 4, topic: 'Pifagor teoremasi' },
					{ id: 103, date: '10.03', value: 5, topic: 'Trigonometriya' },
				],
				absences: [{ id: 104, date: '03.03', topic: 'Kvadrat tenglamalar' }],
			},
			{
				id: 2,
				subject: 'Ingliz tili',
				teacher: 'Smith J.',
				average: 4.5,
				grades: [
					{ id: 201, date: '02.03', value: 4, topic: 'Present Perfect' },
					{ id: 202, date: '06.03', value: 5, topic: 'Past Simple' },
				],
				absences: [], // 100% ishtirok
			},
		],
	},
	'child-2': {
		id: 'child-2',
		name: 'Rustamova Laylo',
		class: '5-B',
		gpa: '3.9',
		absencesCount: 3,
		status: 'Yaxshi',
		subjects: [
			{
				id: 3,
				subject: 'Ona tili',
				teacher: 'Karimova Dilnoza',
				average: 4.2,
				grades: [
					{ id: 301, date: '01.03', value: 4, topic: 'Sifatdosh' },
					{ id: 302, date: '04.03', value: 5, topic: 'Ravishdosh' },
				],
				absences: [
					{ id: 303, date: '09.03', topic: "Bog'lovchilar" },
					{ id: 304, date: '11.03', topic: "Yordamchi so'zlar" },
				],
			},
			{
				id: 4,
				subject: 'Tabiatshunoslik',
				teacher: 'Eshmatova Guli',
				average: 3.5,
				grades: [
					{ id: 401, date: '02.03', value: 3, topic: "O'simliklar dunyosi" },
					{ id: 402, date: '06.03', value: 4, topic: 'Suvning xossalari' },
				],
				absences: [{ id: 403, date: '12.03', topic: 'Yovvoyi hayvonlar' }],
			},
		],
	},
}

export function ParentGradesList() {
	const router = useRouter()
	// Tanlangan farzandni boshqarish State'i
	const [selectedChildId, setSelectedChildId] = useState('child-1')

	// Hozirgi tanlangan farzandning ma'lumotlarini ajratib olamiz
	const childData = CHILDREN_GRADES_DATA[selectedChildId]

	// Bahoning rangini aniqlash mantiqi
	const getGradeColor = grade => {
		if (grade >= 5)
			return 'bg-emerald-500/10 text-emerald-700 border-emerald-500/20 hover:bg-emerald-500/20'
		if (grade === 4)
			return 'bg-blue-500/10 text-blue-700 border-blue-500/20 hover:bg-blue-500/20'
		if (grade === 3)
			return 'bg-amber-500/10 text-amber-700 border-amber-500/20 hover:bg-amber-500/20'
		return 'bg-red-500/10 text-red-700 border-red-500/20 hover:bg-red-500/20'
	}

	return (
		<div className='flex flex-col gap-6 max-w-7xl mx-auto w-full pb-10'>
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
						<BreadcrumbPage>Farzandim baholari</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* 2. Sarlavha va FARZAND TANLASH paneli */}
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
							O'zlashtirish va Baholar
						</h2>
						<p className='text-muted-foreground mt-1'>
							Farzandingizning joriy chorakdagi baholari va davomat nazorati.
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

			{/* 3. Asosiy KPI (Key Performance Indicators) */}
			{/* 'key' yordamida farzand o'zgarganda animatsiya qilib yangilaymiz */}
			<div
				key={childData.id}
				className='bg-primary/5 border border-primary/20 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 animate-in fade-in duration-500'
			>
				<div className='flex items-center gap-4'>
					<div className='h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0'>
						<TrendingUp className='h-6 w-6 text-primary' />
					</div>
					<div>
						<h4 className='font-bold text-primary text-lg'>
							{childData.name}ning hisoboti
						</h4>
						<p className='text-sm text-muted-foreground mt-0.5 flex items-center gap-1.5'>
							<ShieldCheck className='h-4 w-4 text-emerald-600' /> Holati:{' '}
							<span className='font-semibold text-foreground'>
								{childData.status}
							</span>
						</p>
					</div>
				</div>
				<div className='flex flex-wrap gap-3'>
					<Badge
						variant='secondary'
						className='px-3 py-1.5 text-base gap-2 font-bold shadow-sm'
					>
						<Star className='h-4 w-4 text-amber-500 fill-amber-500' /> Umumiy
						GPA: {childData.gpa}
					</Badge>
					<Badge
						variant='outline'
						className={`px-3 py-1.5 text-base gap-2 font-bold shadow-sm ${childData.absencesCount > 0 ? 'border-red-200 text-red-600 bg-red-50' : 'border-emerald-200 text-emerald-600 bg-emerald-50'}`}
					>
						{childData.absencesCount > 0 ? (
							<>
								<XCircle className='h-4 w-4' /> {childData.absencesCount} ta
								dars qoldirilgan
							</>
						) : (
							<>
								<CheckCircle2 className='h-4 w-4' /> Dars qoldirmagan
							</>
						)}
					</Badge>
				</div>
			</div>

			{/* 4. Fanlar kesimida Jadval */}
			<Card
				className='shadow-sm border-border/50 animate-in fade-in duration-500 zoom-in-95'
				key={`${childData.id}-table`}
			>
				<CardHeader className='bg-muted/20 border-b pb-4'>
					<CardTitle className='text-lg flex items-center justify-between'>
						<span className='flex items-center gap-2'>
							<BookOpen className='h-5 w-5 text-primary' /> O'qitilayotgan
							fanlar ro'yxati
						</span>
						<Badge
							variant='outline'
							className='font-normal text-muted-foreground'
						>
							{childData.class} sinfi
						</Badge>
					</CardTitle>
				</CardHeader>
				<CardContent className='p-0'>
					<TooltipProvider delayDuration={100}>
						<div className='overflow-x-auto custom-scrollbar'>
							<Table>
								<TableHeader className='bg-muted/10'>
									<TableRow>
										<TableHead className='w-[50px] text-center'>T/R</TableHead>
										<TableHead className='min-w-[200px] border-r'>
											Fan nomi va O'qituvchi
										</TableHead>
										<TableHead className='min-w-[250px] border-r'>
											Olingan baholar
										</TableHead>
										<TableHead className='min-w-[200px]'>
											Davomat (Qoldirilgan)
										</TableHead>
										<TableHead className='text-center border-l bg-muted/5'>
											O'rtacha
										</TableHead>
									</TableRow>
								</TableHeader>
								<TableBody>
									{childData.subjects.map((item, index) => (
										<TableRow
											key={item.id}
											className='hover:bg-muted/10 transition-colors group'
										>
											<TableCell className='text-center text-muted-foreground font-medium'>
												{index + 1}
											</TableCell>

											{/* Fan va O'qituvchi */}
											<TableCell className='border-r bg-background group-hover:bg-muted/10 transition-colors'>
												<div className='space-y-1'>
													<p className='font-bold text-base text-foreground'>
														{item.subject}
													</p>
													<p className='text-xs text-muted-foreground font-medium flex items-center gap-1'>
														<ShieldCheck className='h-3 w-3 text-primary/70' />{' '}
														{item.teacher}
													</p>
												</div>
											</TableCell>

											{/* 1-USTUN: BAHOLAR */}
											<TableCell className='border-r'>
												<div className='flex flex-wrap items-center gap-2 py-1'>
													{item.grades.map(grade => (
														<Tooltip key={grade.id}>
															<TooltipTrigger asChild>
																<div
																	className={`h-8 w-8 rounded-md flex items-center justify-center font-bold text-sm border shadow-sm transition-colors cursor-pointer ${getGradeColor(grade.value)}`}
																>
																	{grade.value}
																</div>
															</TooltipTrigger>
															<TooltipContent
																side='top'
																className='p-3 max-w-[200px] shadow-xl border-primary/20 bg-card text-foreground'
															>
																<div className='space-y-2'>
																	<div className='flex items-center justify-between border-b pb-2'>
																		<span className='text-xs font-bold text-primary flex items-center gap-1.5'>
																			<Clock className='h-3 w-3' /> {grade.date}
																		</span>
																		<Badge
																			variant='outline'
																			className='text-[10px] px-1.5 py-0 h-4 border-emerald-200 text-emerald-600 bg-emerald-50'
																		>
																			Baho
																		</Badge>
																	</div>
																	<div>
																		<p className='text-xs text-muted-foreground font-medium'>
																			O'tilgan mavzu:
																		</p>
																		<p className='text-sm font-semibold leading-tight mt-0.5'>
																			{grade.topic}
																		</p>
																	</div>
																</div>
															</TooltipContent>
														</Tooltip>
													))}
													{item.grades.length === 0 && (
														<span className='text-xs text-muted-foreground italic'>
															Hozircha baholar yo'q
														</span>
													)}
												</div>
											</TableCell>

											{/* 2-USTUN: DAVOMAT */}
											<TableCell>
												<div className='flex flex-wrap items-center gap-2 py-1'>
													{item.absences.length > 0 ? (
														item.absences.map(absence => (
															<Tooltip key={absence.id}>
																<TooltipTrigger asChild>
																	<div className='h-8 w-8 rounded-md flex items-center justify-center font-bold text-sm border shadow-sm transition-colors cursor-pointer bg-red-500/10 text-red-700 border-red-500/20 hover:bg-red-500/20'>
																		DQ
																	</div>
																</TooltipTrigger>
																<TooltipContent
																	side='top'
																	className='p-3 max-w-[200px] shadow-xl border-primary/20 bg-card text-foreground'
																>
																	<div className='space-y-2'>
																		<div className='flex items-center justify-between border-b pb-2'>
																			<span className='text-xs font-bold text-primary flex items-center gap-1.5'>
																				<Clock className='h-3 w-3' />{' '}
																				{absence.date}
																			</span>
																			<Badge
																				variant='destructive'
																				className='text-[10px] px-1.5 py-0 h-4 bg-red-500'
																			>
																				Davomat
																			</Badge>
																		</div>
																		<div>
																			<p className='text-xs text-muted-foreground font-medium'>
																				Qoldirilgan dars mavzusi:
																			</p>
																			<p className='text-sm font-semibold leading-tight mt-0.5'>
																				{absence.topic}
																			</p>
																			<p className='text-[10px] text-red-500 mt-2 font-medium flex items-center gap-1'>
																				<Info className='h-3 w-3' /> Sababsiz
																				qoldirilgan
																			</p>
																		</div>
																	</div>
																</TooltipContent>
															</Tooltip>
														))
													) : (
														<Badge
															variant='outline'
															className='bg-emerald-50 text-emerald-600 border-emerald-200 gap-1.5 py-1'
														>
															<CheckCircle2 className='h-3.5 w-3.5' /> 100%
															ishtirok
														</Badge>
													)}
												</div>
											</TableCell>

											{/* O'rtacha baho */}
											<TableCell className='text-center border-l bg-muted/5'>
												<Badge
													variant='outline'
													className={`text-base font-bold px-3 py-1 shadow-sm ${item.average >= 4.5 ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : item.average >= 3.5 ? 'bg-blue-50 text-blue-600 border-blue-200' : 'bg-amber-50 text-amber-600 border-amber-200'}`}
												>
													{item.average}
												</Badge>
											</TableCell>
										</TableRow>
									))}
								</TableBody>
							</Table>
						</div>
					</TooltipProvider>
				</CardContent>
			</Card>
		</div>
	)
}
