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
import { Input } from '@/components/ui/input'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import {
	AlertCircle,
	BookOpen,
	CalendarDays,
	Edit,
	Eye,
	MoreHorizontal,
	Plus,
	Search,
	Trash2,
	Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const initialClasses = [
	{
		id: 'CLS-001',
		name: '11-A',
		headTeacher: 'Karimova Dilnoza',
		studentsCount: 28,
		shift: '1',
	},
	{
		id: 'CLS-002',
		name: '9-B',
		headTeacher: 'Aliyev Botir',
		studentsCount: 32,
		shift: '2',
	},
	{
		id: 'CLS-003',
		name: '5-A',
		headTeacher: 'Eshmatova Guli',
		studentsCount: 25,
		shift: '1',
	},
]

export function DirectorClassesList() {
	const router = useRouter()
	const [searchTerm, setSearchTerm] = useState('')
	const [classes, setClasses] = useState(initialClasses)
	const [deleteId, setDeleteId] = useState(null)

	const filteredClasses = classes.filter(c =>
		c.name.toLowerCase().includes(searchTerm.toLowerCase()),
	)

	const getActionUrl = (actionType, id = '') =>
		`/dashboards/director/classes/actions?${actionType}=${id}`

	const handleConfirmDelete = () => {
		setClasses(classes.filter(c => c.id !== deleteId))
		setDeleteId(null)
	}

	const ActionsMenu = ({ id }) => (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant='ghost' size='icon'>
					<MoreHorizontal className='h-4 w-4' />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align='end' className='w-40'>
				<DropdownMenuItem onClick={() => router.push(getActionUrl('view', id))}>
					<Eye className='mr-2 h-4 w-4 text-muted-foreground' /> Ko'rish
				</DropdownMenuItem>
				<DropdownMenuItem onClick={() => router.push(getActionUrl('edit', id))}>
					<Edit className='mr-2 h-4 w-4 text-muted-foreground' /> Tahrirlash
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					className='text-destructive focus:bg-destructive/10'
					onClick={() => setDeleteId(id)}
				>
					<Trash2 className='mr-2 h-4 w-4' /> O'chirish
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Sinflar ro'yxati</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col gap-4 sm:flex-row sm:items-center justify-between border-b pb-6'>
				<div>
					<h2 className='text-3xl font-bold tracking-tight'>
						Sinflarni boshqarish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Maktabdagi barcha sinflar, ularning rahbarlari va ro'yxati.
					</p>
				</div>
				<Button
					onClick={() => router.push(getActionUrl('create', 'true'))}
					className='shrink-0 gap-2 shadow-sm'
				>
					<Plus className='h-4 w-4' /> Yangi sinf yaratish
				</Button>
			</div>

			<div className='rounded-xl border bg-card shadow-sm p-4'>
				<div className='relative w-full max-w-sm mb-4'>
					<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
					<Input
						placeholder='Sinf nomini qidirish...'
						className='pl-9'
						value={searchTerm}
						onChange={e => setSearchTerm(e.target.value)}
					/>
				</div>

				<Table>
					<TableHeader>
						<TableRow className='bg-muted/50'>
							<TableHead className='w-[50px] text-center'>T/R</TableHead>
							<TableHead>Sinf nomi</TableHead>
							<TableHead>Sinf rahbari</TableHead>
							<TableHead className='text-center'>O'quvchilar soni</TableHead>
							<TableHead className='text-center'>Smena</TableHead>
							<TableHead className='text-center w-[80px]'>Amallar</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{filteredClasses.map((cls, i) => (
							<TableRow key={cls.id} className='hover:bg-muted/30'>
								<TableCell className='text-center text-muted-foreground'>
									{i + 1}
								</TableCell>
								<TableCell className='font-bold flex items-center gap-2 text-primary'>
									<BookOpen className='h-4 w-4' /> {cls.name}
								</TableCell>
								<TableCell>{cls.headTeacher}</TableCell>
								<TableCell className='text-center'>
									<Badge variant='secondary' className='gap-1'>
										<Users className='h-3 w-3' /> {cls.studentsCount}
									</Badge>
								</TableCell>
								<TableCell className='text-center'>
									<span className='flex items-center justify-center gap-1 text-sm text-muted-foreground'>
										<CalendarDays className='h-3 w-3' /> {cls.shift}-smena
									</span>
								</TableCell>
								<TableCell className='text-center'>
									<ActionsMenu id={cls.name} />
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>

			<AlertDialog
				open={!!deleteId}
				onOpenChange={open => !open && setDeleteId(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle className='flex items-center gap-2 text-destructive'>
							<AlertCircle className='h-5 w-5' /> Tasdiqlang
						</AlertDialogTitle>
						<AlertDialogDescription>
							Haqiqatan ham <strong>{deleteId}</strong> sinfini o'chirib
							tashlamoqchimisiz? Bu unga bog'langan barcha jadvallarga ta'sir
							qilishi mumkin.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Bekor qilish</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleConfirmDelete}
							className='bg-destructive hover:bg-destructive/90 text-white'
						>
							Ha, o'chirilsin
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
