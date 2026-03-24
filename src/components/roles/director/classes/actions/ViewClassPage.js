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
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
	ArrowLeft,
	BookOpen,
	CalendarDays,
	Edit,
	GraduationCap,
	ShieldCheck,
	User,
	Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ViewClassPage({ id, currentTab }) {
	const router = useRouter()

	// Tab o'zgarganda URL ni yangilaymiz
	const handleTabChange = val => {
		router.push(`/dashboards/director/classes/actions?view=${id}&tab=${val}`)
	}

	// Demo ma'lumotlar
	const classData = {
		name: id,
		shift: '1',
		headTeacher: 'Karimova Dilnoza',
		studentsCount: 28,
	}
	const classTeachers = [
		{ id: 1, name: 'Aliyev B.', subject: 'Matematika' },
		{ id: 2, name: 'Smith J.', subject: 'Ingliz tili' },
	]
	const classStudents = [
		{ id: 1, name: 'Rustamov Umid', phone: '+998 90 111 22 33' },
		{ id: 2, name: 'Olimova Zarina', phone: '+998 93 222 33 44' },
	]
	const classParents = [
		{
			id: 1,
			name: 'Rustamov Alisher',
			child: 'Rustamov Umid',
			phone: '+998 90 555 66 77',
		},
	]

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto pb-10 w-full'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director/classes'>
							Sinflar
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{id} sinfi</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => router.push('/dashboards/director/classes')}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-3xl font-bold tracking-tight'>{id} sinfi</h2>
						<div className='flex items-center gap-2 mt-2'>
							<Badge className='bg-primary/10 text-primary hover:bg-primary/20 font-medium border-primary/20'>
								{classData.shift}-smena
							</Badge>
							<Badge variant='secondary' className='gap-1 font-medium'>
								<Users className='h-3 w-3' /> {classData.studentsCount} o'quvchi
							</Badge>
						</div>
					</div>
				</div>
				<Button
					onClick={() =>
						router.push(`/dashboards/director/classes/actions?edit=${id}`)
					}
					className='gap-2 shadow-sm'
				>
					<Edit className='h-4 w-4' /> Tahrirlash
				</Button>
			</div>

			<Tabs
				value={currentTab}
				onValueChange={handleTabChange}
				className='space-y-6'
			>
				<TabsList className='grid w-full max-w-2xl grid-cols-4'>
					<TabsTrigger value='info' className='gap-1.5'>
						<BookOpen className='h-4 w-4' /> Ma'lumot
					</TabsTrigger>
					<TabsTrigger value='teachers' className='gap-1.5'>
						<ShieldCheck className='h-4 w-4' /> O'qituvchilar
					</TabsTrigger>
					<TabsTrigger value='students' className='gap-1.5'>
						<GraduationCap className='h-4 w-4' /> O'quvchilar
					</TabsTrigger>
					<TabsTrigger value='parents' className='gap-1.5'>
						<Users className='h-4 w-4' /> Ota-onalar
					</TabsTrigger>
				</TabsList>

				{/* 1. SINF MA'LUMOTLARI */}
				<TabsContent value='info' className='mt-4'>
					<Card className='shadow-sm border-primary/10 bg-primary/5 max-w-2xl'>
						<CardHeader>
							<CardTitle className='text-lg flex items-center gap-2'>
								<BookOpen className='h-5 w-5 text-primary' /> Asosiy parametrlar
							</CardTitle>
						</CardHeader>
						<CardContent className='grid sm:grid-cols-2 gap-6'>
							<div className='border-b border-primary/10 pb-3'>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<User className='h-4 w-4' /> Sinf rahbari
								</span>
								<p className='font-semibold text-lg mt-1'>
									{classData.headTeacher}
								</p>
							</div>
							<div className='border-b border-primary/10 pb-3'>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<CalendarDays className='h-4 w-4' /> O'qish smenasi
								</span>
								<p className='font-semibold text-lg mt-1'>
									{classData.shift}-smena
								</p>
							</div>
							<div>
								<span className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
									<Users className='h-4 w-4' /> O'quvchilar soni
								</span>
								<p className='font-semibold text-lg mt-1'>
									{classData.studentsCount} nafar
								</p>
							</div>
						</CardContent>
					</Card>
				</TabsContent>

				{/* 2. SINF O'QITUVCHILARI */}
				<TabsContent value='teachers' className='mt-4'>
					<div className='rounded-xl border bg-card shadow-sm overflow-hidden'>
						<Table>
							<TableHeader className='bg-muted/50'>
								<TableRow>
									<TableHead>O'qituvchi F.I.O</TableHead>
									<TableHead>Dars beradigan fani</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{classTeachers.map(t => (
									<TableRow key={t.id}>
										<TableCell className='font-medium flex items-center gap-2'>
											<ShieldCheck className='h-4 w-4 text-muted-foreground' />
											{t.name}
										</TableCell>
										<TableCell>
											<Badge variant='secondary'>{t.subject}</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</TabsContent>

				{/* 3. SINF O'QUVCHILARI */}
				<TabsContent value='students' className='mt-4'>
					<div className='rounded-xl border bg-card shadow-sm overflow-hidden'>
						<Table>
							<TableHeader className='bg-muted/50'>
								<TableRow>
									<TableHead className='w-[50px] text-center'>T/R</TableHead>
									<TableHead>O'quvchi F.I.O</TableHead>
									<TableHead>Telefon raqami</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{classStudents.map((s, i) => (
									<TableRow key={s.id}>
										<TableCell className='text-center text-muted-foreground'>
											{i + 1}
										</TableCell>
										<TableCell className='font-medium flex items-center gap-2'>
											<GraduationCap className='h-4 w-4 text-muted-foreground' />
											{s.name}
										</TableCell>
										<TableCell>{s.phone}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</TabsContent>

				{/* 4. SINF OTA-ONALARI */}
				<TabsContent value='parents' className='mt-4'>
					<div className='rounded-xl border bg-card shadow-sm overflow-hidden'>
						<Table>
							<TableHeader className='bg-muted/50'>
								<TableRow>
									<TableHead>Ota / Ona F.I.O</TableHead>
									<TableHead>Farzandi</TableHead>
									<TableHead>Telefon raqami</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{classParents.map(p => (
									<TableRow key={p.id}>
										<TableCell className='font-medium flex items-center gap-2'>
											<User className='h-4 w-4 text-muted-foreground' />
											{p.name}
										</TableCell>
										<TableCell>
											<Badge
												variant='outline'
												className='text-primary border-primary/20 bg-primary/5'
											>
												{p.child}
											</Badge>
										</TableCell>
										<TableCell>{p.phone}</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</TabsContent>
			</Tabs>
		</div>
	)
}
