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
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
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
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
	AlertCircle,
	Edit,
	Eye,
	Link as LinkIcon,
	MoreHorizontal,
	Plus,
	Search,
	ShieldCheck,
	Trash2,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const TAB_CONFIG = {
	xodimlar: { title: "Xodimlar ro'yxati", btnLabel: 'Yangi xodim' },
	students: { title: "O'quvchilar ro'yxati", btnLabel: "Yangi o'quvchi" },
	parents: { title: "Ota-onalar ro'yxati", btnLabel: 'Yangi ota-ona' },
}

// Global Mantiq uchun yagona massiv (Relational Data)
const initialUsers = [
	{
		id: 'T-1',
		tab: 'xodimlar',
		name: 'Aliyev Botir',
		role: 'Matematika',
		phone: '+998 90 123 45 67',
	},
	{
		id: 'S-1',
		tab: 'students',
		name: 'Rustamov Umid',
		class: '11-A',
		phone: '+998 93 111 22 33',
		parentId: 'P-1',
	},
	{
		id: 'S-2',
		tab: 'students',
		name: 'Olimova Zarina',
		class: '9-B',
		phone: '+998 94 222 33 44',
		parentId: null,
	},
	{
		id: 'P-1',
		tab: 'parents',
		name: 'Rustamov Alisher',
		phone: '+998 90 444 55 66',
		childId: 'S-1',
	},
	{
		id: 'P-2',
		tab: 'parents',
		name: 'Olimova Malika',
		phone: '+998 90 555 66 77',
		childId: null,
	},
]

export function DirectorUsersList({ activeTab }) {
	const router = useRouter()
	const [users, setUsers] = useState(initialUsers)
	const [searchTerm, setSearchTerm] = useState('')

	// Modallar uchun State
	const [deleteId, setDeleteId] = useState(null)
	const [linkModal, setLinkModal] = useState({
		isOpen: false,
		type: null,
		targetId: null,
	})

	const config = TAB_CONFIG[activeTab] || TAB_CONFIG['xodimlar']
	const filteredUsers = users.filter(
		u =>
			u.tab === activeTab &&
			u.name.toLowerCase().includes(searchTerm.toLowerCase()),
	)

	// URL generatsiyasi
	const getActionUrl = (actionType, id = '') =>
		`/dashboards/director/users?actions=${activeTab}&${actionType}=${id}`

	// Ota-ona va farzandni bog'lash mantig'i
	const handleLinkUsers = (studentId, parentId) => {
		setUsers(
			users.map(u => {
				if (u.id === studentId) return { ...u, parentId }
				if (u.id === parentId) return { ...u, childId: studentId }
				return u
			}),
		)
		setLinkModal({ isOpen: false, type: null, targetId: null })
	}

	// O'chirish mantig'i
	const handleConfirmDelete = () => {
		setUsers(users.filter(u => u.id !== deleteId))
		setDeleteId(null)
	}

	// Umumiy Amallar menyusi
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
		<div className='flex flex-col gap-6 max-w-7xl mx-auto w-full pb-10'>
			{/* Sarlavha va Breadcrumb */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Foydalanuvchilar</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div>
					<h2 className='text-3xl font-bold tracking-tight'>{config.title}</h2>
					<p className='text-muted-foreground mt-1'>
						Maktabdagi barcha shaxslarni boshqarish.
					</p>
				</div>
				<Button
					onClick={() => router.push(getActionUrl('create', 'true'))}
					className='shrink-0 gap-2 shadow-sm'
				>
					<Plus className='h-4 w-4' /> {config.btnLabel}
				</Button>
			</div>

			<Tabs
				value={activeTab}
				onValueChange={val =>
					router.push(`/dashboards/director/users?actions=${val}`)
				}
				className='space-y-6'
			>
				<TabsList className='grid w-full max-w-md grid-cols-3'>
					<TabsTrigger value='xodimlar'>Xodimlar</TabsTrigger>
					<TabsTrigger value='students'>O'quvchilar</TabsTrigger>
					<TabsTrigger value='parents'>Ota-onalar</TabsTrigger>
				</TabsList>

				<div className='rounded-xl border bg-card shadow-sm p-4'>
					<div className='relative w-full max-w-sm mb-4'>
						<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
						<Input
							placeholder="Ism bo'yicha qidirish..."
							className='pl-9'
							value={searchTerm}
							onChange={e => setSearchTerm(e.target.value)}
						/>
					</div>

					<Table>
						<TableHeader>
							<TableRow className='bg-muted/50'>
								<TableHead className='w-[50px] text-center'>T/R</TableHead>
								<TableHead>F.I.O</TableHead>
								{activeTab === 'xodimlar' && <TableHead>Lavozimi</TableHead>}
								{activeTab === 'students' && (
									<>
										<TableHead>Sinfi</TableHead>
										<TableHead>Ota-onasi</TableHead>
									</>
								)}
								{activeTab === 'parents' && <TableHead>Farzandi</TableHead>}
								<TableHead>Telefon raqami</TableHead>
								<TableHead className='text-center'>Holat</TableHead>
								<TableHead className='text-center w-[80px]'>Amallar</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{filteredUsers.map((user, i) => {
								// Bog'langan ma'lumotlarni topish
								const parent = user.parentId
									? users.find(u => u.id === user.parentId)
									: null
								const child = user.childId
									? users.find(u => u.id === user.childId)
									: null

								return (
									<TableRow key={user.id}>
										<TableCell className='text-center text-muted-foreground'>
											{i + 1}
										</TableCell>
										<TableCell className='font-medium flex items-center gap-2'>
											{activeTab === 'xodimlar' ? (
												<ShieldCheck className='h-4 w-4 text-primary' />
											) : (
												<User className='h-4 w-4 text-primary' />
											)}
											{user.name}
										</TableCell>

										{/* Dinamik Ustunlar */}
										{activeTab === 'xodimlar' && (
											<TableCell>
												<Badge variant='secondary'>{user.role}</Badge>
											</TableCell>
										)}
										{activeTab === 'students' && (
											<>
												<TableCell>
													<Badge variant='outline'>{user.class}</Badge>
												</TableCell>
												<TableCell>
													{parent ? (
														<span className='text-sm font-semibold text-primary'>
															{parent.name}
														</span>
													) : (
														<Button
															variant='outline'
															size='sm'
															className='h-7 text-xs gap-1'
															onClick={() =>
																setLinkModal({
																	isOpen: true,
																	type: 'student',
																	targetId: user.id,
																})
															}
														>
															<LinkIcon className='h-3 w-3' /> Biriktirish
														</Button>
													)}
												</TableCell>
											</>
										)}
										{activeTab === 'parents' && (
											<TableCell>
												{child ? (
													<span className='text-sm font-semibold text-primary'>
														{child.name}
													</span>
												) : (
													<Button
														variant='outline'
														size='sm'
														className='h-7 text-xs gap-1'
														onClick={() =>
															setLinkModal({
																isOpen: true,
																type: 'parent',
																targetId: user.id,
															})
														}
													>
														<LinkIcon className='h-3 w-3' /> Biriktirish
													</Button>
												)}
											</TableCell>
										)}

										<TableCell>{user.phone}</TableCell>
										<TableCell className='text-center'>
											<Badge className='bg-emerald-500/10 text-emerald-500'>
												Faol
											</Badge>
										</TableCell>
										<TableCell className='text-center'>
											<ActionsMenu id={user.id} />
										</TableCell>
									</TableRow>
								)
							})}
						</TableBody>
					</Table>
				</div>
			</Tabs>

			{/* BIRIKTIRISH MODALI */}
			<Dialog
				open={linkModal.isOpen}
				onOpenChange={open =>
					!open && setLinkModal({ isOpen: false, type: null, targetId: null })
				}
			>
				<DialogContent className='sm:max-w-md'>
					<DialogHeader>
						<DialogTitle>
							{linkModal.type === 'student'
								? 'Ota-onani biriktirish'
								: 'Farzandni biriktirish'}
						</DialogTitle>
						<DialogDescription>
							Ro'yxatdan bo'sh bo'lgan shaxsni tanlang va biriktiring.
						</DialogDescription>
					</DialogHeader>
					<div className='max-h-[300px] overflow-y-auto space-y-2 mt-4 pr-2'>
						{users
							.filter(u =>
								linkModal.type === 'student'
									? u.tab === 'parents' && !u.childId
									: u.tab === 'students' && !u.parentId,
							)
							.map(available => (
								<div
									key={available.id}
									className='flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50'
								>
									<div>
										<p className='font-medium text-sm'>{available.name}</p>
										<p className='text-xs text-muted-foreground'>
											{available.phone}
										</p>
									</div>
									<Button
										size='sm'
										onClick={() =>
											linkModal.type === 'student'
												? handleLinkUsers(linkModal.targetId, available.id)
												: handleLinkUsers(available.id, linkModal.targetId)
										}
									>
										Biriktirish
									</Button>
								</div>
							))}
						{users.filter(u =>
							linkModal.type === 'student'
								? u.tab === 'parents' && !u.childId
								: u.tab === 'students' && !u.parentId,
						).length === 0 && (
							<p className='text-center text-sm text-muted-foreground py-4'>
								Bo'sh shaxslar topilmadi.
							</p>
						)}
					</div>
				</DialogContent>
			</Dialog>

			{/* O'CHIRISH MODALI */}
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
							Haqiqatan ham ushbu shaxsni o'chirib tashlamoqchimisiz?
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
