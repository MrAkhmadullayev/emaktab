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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
	AlertCircle,
	ArrowLeft,
	BookOpen,
	DoorOpen,
	Edit,
	Eye,
	MoreHorizontal,
	Plus,
	Search,
	Trash2,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const TAB_CONFIG = {
	subjects: { label: 'Fan', plural: 'Fanlar', icon: BookOpen },
	rooms: { label: 'Xona', plural: 'Xonalar', icon: DoorOpen },
}

const initialSubjects = [
	{ id: 'SUB-1', name: 'Ona tili', code: 'ONAT', type: 'Gumanitar' },
	{ id: 'SUB-2', name: 'Matematika', code: 'MAT', type: 'Aniq fan' },
]

const initialRooms = [
	{ id: 'RM-1', name: '12-xona', capacity: 30, type: 'Oddiy' },
	{
		id: 'RM-2',
		name: 'Informatika xonasi',
		capacity: 15,
		type: 'Laboratoriya',
	},
]

export function SettingsList({ role, schoolId, tab }) {
	const router = useRouter()
	const [searchTerm, setSearchTerm] = useState('')
	const [deleteItem, setDeleteItem] = useState(null)

	const config = TAB_CONFIG[tab] || TAB_CONFIG['subjects']

	const handleTabChange = newTab => {
		router.push(
			`/dashboards/admin/settings/actions?action=settings&role=${role}&school=${schoolId}&tab=${newTab}`,
		)
	}

	const getActionUrl = (actionType, id = '') => {
		return `/dashboards/admin/settings/actions?action=settings&role=${role}&school=${schoolId}&tab=${tab}&${actionType}=${id}`
	}

	// Jadvallar uchun harakatlar menyusi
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
					onClick={() => setDeleteItem(id)}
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
						<BreadcrumbLink href='/dashboards/admin'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin/settings'>
							Sozlamalar
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<span className='text-muted-foreground'>{schoolId}</span>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{config.plural}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col gap-4 sm:flex-row sm:items-center justify-between border-b pb-6'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => router.push('/dashboards/admin/settings')}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-3xl font-bold tracking-tight'>
							Maktab sozlamalari
						</h2>
						<p className='text-muted-foreground mt-1'>
							Maktab ID: <strong className='text-foreground'>{schoolId}</strong>
						</p>
					</div>
				</div>
				<Button
					onClick={() => router.push(getActionUrl('create', 'true'))}
					className='shrink-0 gap-2 shadow-sm'
				>
					<Plus className='h-4 w-4' /> Yangi {config.label.toLowerCase()}
				</Button>
			</div>

			<Tabs value={tab} onValueChange={handleTabChange} className='space-y-6'>
				<TabsList className='grid w-full max-w-md grid-cols-2'>
					<TabsTrigger value='subjects' className='gap-2'>
						<BookOpen className='h-4 w-4' /> Fanlar
					</TabsTrigger>
					<TabsTrigger value='rooms' className='gap-2'>
						<DoorOpen className='h-4 w-4' /> Xonalar
					</TabsTrigger>
				</TabsList>

				<div className='rounded-xl border bg-card shadow-sm p-4'>
					<div className='flex items-center justify-between mb-4'>
						<div className='relative w-full max-w-sm'>
							<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
							<Input
								placeholder={`${config.plural} ichidan qidirish...`}
								className='pl-9'
								value={searchTerm}
								onChange={e => setSearchTerm(e.target.value)}
							/>
						</div>
					</div>

					<TabsContent value='subjects' className='m-0 border-t pt-4'>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className='w-[50px]'>T/R</TableHead>
									<TableHead>Fan nomi</TableHead>
									<TableHead>Qisqartma</TableHead>
									<TableHead>Turi</TableHead>
									<TableHead className='text-center w-[80px]'>
										Amallar
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{initialSubjects
									.filter(s =>
										s.name.toLowerCase().includes(searchTerm.toLowerCase()),
									)
									.map((sub, i) => (
										<TableRow key={sub.id}>
											<TableCell className='text-muted-foreground'>
												{i + 1}
											</TableCell>
											<TableCell className='font-medium flex items-center gap-2'>
												<BookOpen className='h-4 w-4 text-primary' /> {sub.name}
											</TableCell>
											<TableCell>
												<Badge variant='secondary'>{sub.code}</Badge>
											</TableCell>
											<TableCell>{sub.type}</TableCell>
											<TableCell className='text-center'>
												<ActionsMenu id={sub.id} />
											</TableCell>
										</TableRow>
									))}
							</TableBody>
						</Table>
					</TabsContent>

					<TabsContent value='rooms' className='m-0 border-t pt-4'>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead className='w-[50px]'>T/R</TableHead>
									<TableHead>Xona nomi</TableHead>
									<TableHead>Sig'imi (O'quvchi)</TableHead>
									<TableHead>Xona turi</TableHead>
									<TableHead className='text-center w-[80px]'>
										Amallar
									</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{initialRooms
									.filter(r =>
										r.name.toLowerCase().includes(searchTerm.toLowerCase()),
									)
									.map((room, i) => (
										<TableRow key={room.id}>
											<TableCell className='text-muted-foreground'>
												{i + 1}
											</TableCell>
											<TableCell className='font-medium flex items-center gap-2'>
												<DoorOpen className='h-4 w-4 text-primary' />{' '}
												{room.name}
											</TableCell>
											<TableCell>{room.capacity} nafar</TableCell>
											<TableCell>
												<Badge variant='outline'>{room.type}</Badge>
											</TableCell>
											<TableCell className='text-center'>
												<ActionsMenu id={room.id} />
											</TableCell>
										</TableRow>
									))}
							</TableBody>
						</Table>
					</TabsContent>
				</div>
			</Tabs>

			{/* O'CHIRISH MODALI */}
			<AlertDialog
				open={!!deleteItem}
				onOpenChange={open => !open && setDeleteItem(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle className='flex items-center gap-2 text-destructive'>
							<AlertCircle className='h-5 w-5' /> Tasdiqlang
						</AlertDialogTitle>
						<AlertDialogDescription>
							Haqiqatan ham ushbu {config.label.toLowerCase()}ni butunlay
							o'chirib tashlamoqchimisiz?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Bekor qilish</AlertDialogCancel>
						<AlertDialogAction
							onClick={() => {
								alert("O'chirildi!")
								setDeleteItem(null)
							}}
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
