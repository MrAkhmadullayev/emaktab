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
import { Button } from '@/components/ui/button'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
	AlertCircle,
	ArrowLeft,
	Edit,
	Eye,
	Link as LinkIcon,
	MoreHorizontal,
	Plus,
	Trash2,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const ROLE_CONFIG = {
	teachers: { label: "O'qituvchi", plural: "O'qituvchilar" },
	students: { label: "O'quvchi", plural: "O'quvchilar" },
	parents: { label: 'Ota-ona', plural: 'Ota-onalar' },
}

const initialUsers = [
	{
		id: 'T-1',
		role: 'teachers',
		firstName: 'Ali',
		lastName: 'Valiyev',
		phone: '+998901112233',
		status: 'active',
	},
	{
		id: 'S-1',
		role: 'students',
		firstName: 'Umid',
		lastName: 'Karimov',
		phone: '+998902223344',
		parentId: 'P-1',
		status: 'active',
	},
	{
		id: 'P-1',
		role: 'parents',
		firstName: 'Rustam',
		lastName: 'Karimov',
		gender: 'erkak',
		phone: '+998904445566',
		childId: 'S-1',
		status: 'active',
	},
]

export function UsersList({ role, schoolId }) {
	const router = useRouter()
	const [users, setUsers] = useState(initialUsers)
	const [searchTerm, setSearchTerm] = useState('')
	const [userToDelete, setUserToDelete] = useState(null)

	const config = ROLE_CONFIG[role] || ROLE_CONFIG['teachers']

	const handleTabChange = newRole => {
		router.push(
			`/dashboards/admin/users/actions?action=users&role=${newRole}&school=${schoolId}`,
		)
	}

	// URL Generator (Ko'rish va Tahrirlash uchun)
	const getActionUrl = (actionType, userId) => {
		return `/dashboards/admin/users/actions?action=users&role=${role}&school=${schoolId}&${actionType}=${userId}`
	}

	// Umumiy Actions Menyusi
	const ActionsMenu = ({ userId }) => (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant='ghost' size='icon'>
					<MoreHorizontal className='h-4 w-4' />
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align='end'>
				<DropdownMenuItem
					onClick={() => router.push(getActionUrl('view', userId))}
				>
					<Eye className='mr-2 h-4 w-4' /> Ko'rish
				</DropdownMenuItem>
				<DropdownMenuItem
					onClick={() => router.push(getActionUrl('edit', userId))}
				>
					<Edit className='mr-2 h-4 w-4' /> Tahrirlash
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem
					className='text-destructive'
					onClick={() => setUserToDelete(userId)}
				>
					<Trash2 className='mr-2 h-4 w-4' /> O'chirish
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)

	return (
		<div className='flex flex-col gap-6'>
			{/* Breadcrumb va Sarlavhalar oldingidek... */}
			<div className='flex items-center justify-between border-b pb-6'>
				<div className='flex items-center gap-4'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => router.push('/dashboards/admin/users')}
						className='rounded-full shadow-sm'
					>
						<ArrowLeft className='h-4 w-4' />
					</Button>
					<div>
						<h2 className='text-3xl font-bold tracking-tight'>
							Foydalanuvchilarni boshqarish
						</h2>
						<p className='text-muted-foreground mt-1'>
							Maktab ID: <strong className='text-foreground'>{schoolId}</strong>
						</p>
					</div>
				</div>
				{/* Yangi tugma URL ga o'tadi */}
				<Button
					onClick={() => router.push(getActionUrl('create', 'user'))}
					className='shrink-0 gap-2 shadow-sm'
				>
					<Plus className='h-4 w-4' /> Yangi {config.label.toLowerCase()}
				</Button>
			</div>

			<Tabs value={role} onValueChange={handleTabChange} className='space-y-6'>
				<TabsList className='grid w-full max-w-md grid-cols-3'>
					<TabsTrigger value='teachers'>O'qituvchilar</TabsTrigger>
					<TabsTrigger value='students'>O'quvchilar</TabsTrigger>
					<TabsTrigger value='parents'>Ota-onalar</TabsTrigger>
				</TabsList>

				<div className='rounded-xl border bg-card shadow-sm p-4'>
					{/* Jadval korpuslari. Real loyihada ushbu Array larni alohida render qilasiz */}
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead className='w-[50px]'>T/R</TableHead>
								<TableHead>{config.label} F.I.O</TableHead>
								<TableHead>Telefon raqami</TableHead>
								{role !== 'teachers' && (
									<TableHead>
										{role === 'students' ? 'Ota-onasi' : 'Farzandi'}
									</TableHead>
								)}
								<TableHead className='text-center'>Holat</TableHead>
								<TableHead className='text-center w-[80px]'>Amallar</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{users
								.filter(u => u.role === role)
								.map((u, i) => (
									<TableRow key={u.id}>
										<TableCell className='text-muted-foreground'>
											{i + 1}
										</TableCell>
										<TableCell className='font-medium'>
											{u.lastName} {u.firstName}
										</TableCell>
										<TableCell>{u.phone}</TableCell>

										{/* Biriktirish mantigi */}
										{role !== 'teachers' && (
											<TableCell>
												{u.parentId || u.childId ? (
													<span className='text-sm font-medium text-primary'>
														Biriktirilgan
													</span>
												) : (
													<Button
														variant='outline'
														size='sm'
														className='h-7 text-xs gap-1'
													>
														<LinkIcon className='h-3 w-3' /> Biriktirish
													</Button>
												)}
											</TableCell>
										)}

										<TableCell className='text-center'>
											<Badge className='bg-emerald-500/10 text-emerald-500'>
												Faol
											</Badge>
										</TableCell>
										<TableCell className='text-center'>
											<ActionsMenu userId={u.id} />
										</TableCell>
									</TableRow>
								))}
						</TableBody>
					</Table>
				</div>
			</Tabs>

			{/* O'CHIRISH MODALI */}
			<AlertDialog
				open={!!userToDelete}
				onOpenChange={open => !open && setUserToDelete(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle className='flex items-center gap-2 text-destructive'>
							<AlertCircle className='h-5 w-5' /> Tasdiqlang
						</AlertDialogTitle>
						<AlertDialogDescription className='text-base'>
							Haqiqatan ham ushbu foydalanuvchini tizimdan butunlay o'chirib
							tashlamoqchimisiz?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Bekor qilish</AlertDialogCancel>
						<AlertDialogAction
							onClick={() => {
								setUsers(users.filter(u => u.id !== userToDelete))
								setUserToDelete(null)
							}}
							className='bg-destructive hover:bg-destructive/90 text-white'
						>
							O'chirish
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
