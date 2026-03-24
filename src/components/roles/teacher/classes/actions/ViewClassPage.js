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
	GraduationCap,
	ShieldCheck,
	User,
	Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ViewClassPage({ id, currentTab }) {
	const router = useRouter()

	// Tab o'zgarganda URL parametrlarini yangilash
	const handleTabChange = val => {
		router.push(`/dashboards/teacher/classes/actions?view=${id}&tab=${val}`)
	}

	// Demo Ma'lumotlar
	const classStudents = [
		{
			id: 1,
			name: 'Rustamov Umid',
			phone: '+998 90 111 22 33',
			status: "A'lochi",
		},
		{
			id: 2,
			name: 'Olimova Zarina',
			phone: '+998 93 222 33 44',
			status: 'Yaxshi',
		},
	]
	const classTeachers = [
		{ id: 1, name: 'Karimova Dilnoza', subject: 'Ona tili va adabiyot' },
		{ id: 2, name: 'Smith J.', subject: 'Ingliz tili' },
	]
	const classParents = [
		{
			id: 1,
			name: 'Rustamov Alisher',
			child: 'Rustamov Umid',
			phone: '+998 90 555 66 77',
		},
		{
			id: 2,
			name: 'Olimova Malika',
			child: 'Olimova Zarina',
			phone: '+998 90 123 99 88',
		},
	]

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto pb-10 w-full'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/teacher'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/teacher/classes'>
							Mening sinflarim
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{id} sinfi</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex items-center justify-between border-b pb-6'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => router.push('/dashboards/teacher/classes')}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-3xl font-bold tracking-tight'>{id} sinfi</h2>
						<div className='flex items-center gap-2 mt-2'>
							<Badge className='bg-primary/10 text-primary hover:bg-primary/20 font-medium border-primary/20'>
								Sinf rahbari o'zingiz
							</Badge>
							<Badge variant='secondary' className='gap-1 font-medium'>
								<Users className='h-3 w-3' /> {classStudents.length} o'quvchi
							</Badge>
						</div>
					</div>
				</div>
			</div>

			<Tabs
				value={currentTab}
				onValueChange={handleTabChange}
				className='space-y-6'
			>
				<TabsList className='grid w-full max-w-xl grid-cols-3'>
					<TabsTrigger value='students' className='gap-1.5'>
						<GraduationCap className='h-4 w-4' /> O'quvchilar
					</TabsTrigger>
					<TabsTrigger value='teachers' className='gap-1.5'>
						<ShieldCheck className='h-4 w-4' /> O'qituvchilar
					</TabsTrigger>
					<TabsTrigger value='parents' className='gap-1.5'>
						<Users className='h-4 w-4' /> Ota-onalar
					</TabsTrigger>
				</TabsList>

				{/* 1. O'QUVCHILAR TABI */}
				<TabsContent value='students' className='mt-4'>
					<div className='rounded-xl border bg-card shadow-sm overflow-hidden'>
						<div className='p-4 border-b bg-muted/20'>
							<h3 className='font-semibold text-lg flex items-center gap-2'>
								<GraduationCap className='h-5 w-5 text-primary' /> Sinf
								o'quvchilari ro'yxati
							</h3>
						</div>
						<Table>
							<TableHeader className='bg-muted/10'>
								<TableRow>
									<TableHead className='w-[50px] text-center'>T/R</TableHead>
									<TableHead>O'quvchi F.I.O</TableHead>
									<TableHead>Telefon raqami</TableHead>
									<TableHead className='text-center'>O'zlashtirishi</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{classStudents.map((s, i) => (
									<TableRow key={s.id} className='hover:bg-muted/30'>
										<TableCell className='text-center text-muted-foreground'>
											{i + 1}
										</TableCell>
										<TableCell className='font-medium flex items-center gap-2'>
											<User className='h-4 w-4 text-muted-foreground' />
											{s.name}
										</TableCell>
										<TableCell>{s.phone}</TableCell>
										<TableCell className='text-center'>
											<Badge variant='secondary'>{s.status}</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</TabsContent>

				{/* 2. O'QITUVCHILAR TABI */}
				<TabsContent value='teachers' className='mt-4'>
					<div className='rounded-xl border bg-card shadow-sm overflow-hidden'>
						<div className='p-4 border-b bg-muted/20'>
							<h3 className='font-semibold text-lg flex items-center gap-2'>
								<ShieldCheck className='h-5 w-5 text-primary' /> Shu sinfga
								kiradigan o'qituvchilar
							</h3>
						</div>
						<Table>
							<TableHeader className='bg-muted/10'>
								<TableRow>
									<TableHead className='w-[50px] text-center'>T/R</TableHead>
									<TableHead>O'qituvchi F.I.O</TableHead>
									<TableHead>Dars beradigan fani</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{classTeachers.map((t, i) => (
									<TableRow key={t.id} className='hover:bg-muted/30'>
										<TableCell className='text-center text-muted-foreground'>
											{i + 1}
										</TableCell>
										<TableCell className='font-medium flex items-center gap-2'>
											<ShieldCheck className='h-4 w-4 text-primary' />
											{t.name}
										</TableCell>
										<TableCell>
											<Badge
												variant='outline'
												className='border-primary/20 text-primary bg-primary/5'
											>
												{t.subject}
											</Badge>
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
					</div>
				</TabsContent>

				{/* 3. OTA-ONALAR TABI */}
				<TabsContent value='parents' className='mt-4'>
					<div className='rounded-xl border bg-card shadow-sm overflow-hidden'>
						<div className='p-4 border-b bg-muted/20'>
							<h3 className='font-semibold text-lg flex items-center gap-2'>
								<Users className='h-5 w-5 text-primary' /> O'quvchilarning
								ota-onalari
							</h3>
						</div>
						<Table>
							<TableHeader className='bg-muted/10'>
								<TableRow>
									<TableHead className='w-[50px] text-center'>T/R</TableHead>
									<TableHead>Ota / Ona F.I.O</TableHead>
									<TableHead>Farzandi</TableHead>
									<TableHead>Telefon raqami</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{classParents.map((p, i) => (
									<TableRow key={p.id} className='hover:bg-muted/30'>
										<TableCell className='text-center text-muted-foreground'>
											{i + 1}
										</TableCell>
										<TableCell className='font-medium flex items-center gap-2'>
											<User className='h-4 w-4 text-muted-foreground' />
											{p.name}
										</TableCell>
										<TableCell>
											<Badge variant='secondary'>{p.child}</Badge>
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
