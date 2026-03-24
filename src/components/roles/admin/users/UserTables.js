'use client'

import { Badge } from '@/components/ui/badge'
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
import {
	Edit,
	Eye,
	Link as LinkIcon,
	MoreHorizontal,
	Search,
	Trash2,
} from 'lucide-react'
import { useState } from 'react'

// Umumiy harakatlar menyusi (Kodni qayta ishlatish uchun)
const ActionsMenu = () => (
	<DropdownMenu>
		<DropdownMenuTrigger asChild>
			<Button variant='ghost' size='icon'>
				<MoreHorizontal className='h-4 w-4' />
			</Button>
		</DropdownMenuTrigger>
		<DropdownMenuContent align='end'>
			<DropdownMenuItem>
				<Eye className='mr-2 h-4 w-4' /> Ko'rish
			</DropdownMenuItem>
			<DropdownMenuItem>
				<Edit className='mr-2 h-4 w-4' /> Tahrirlash
			</DropdownMenuItem>
			<DropdownMenuSeparator />
			<DropdownMenuItem className='text-destructive'>
				<Trash2 className='mr-2 h-4 w-4' /> O'chirish
			</DropdownMenuItem>
		</DropdownMenuContent>
	</DropdownMenu>
)

export function TeachersTable({ users, searchTerm }) {
	const teachers = users.filter(
		u =>
			u.role === 'teachers' &&
			`${u.firstName} ${u.lastName}`
				.toLowerCase()
				.includes(searchTerm.toLowerCase()),
	)

	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead className='w-[50px]'>T/R</TableHead>
					<TableHead>O'qituvchi F.I.O</TableHead>
					<TableHead>Telefon raqami</TableHead>
					<TableHead className='text-center'>Holat</TableHead>
					<TableHead className='text-center w-[80px]'>Amallar</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{teachers.map((t, i) => (
					<TableRow key={t.id}>
						<TableCell className='text-muted-foreground'>{i + 1}</TableCell>
						<TableCell className='font-medium'>
							{t.lastName} {t.firstName} {t.patronymic}
						</TableCell>
						<TableCell>{t.phone}</TableCell>
						<TableCell className='text-center'>
							<Badge className='bg-emerald-500/10 text-emerald-500'>Faol</Badge>
						</TableCell>
						<TableCell className='text-center'>
							<ActionsMenu />
						</TableCell>
					</TableRow>
				))}
			</TableBody>
		</Table>
	)
}

export function StudentsTable({ users, searchTerm, linkUsers }) {
	const students = users.filter(
		u =>
			u.role === 'students' &&
			`${u.firstName} ${u.lastName}`
				.toLowerCase()
				.includes(searchTerm.toLowerCase()),
	)
	const [linkModalOpen, setLinkModalOpen] = useState(false)
	const [selectedStudentId, setSelectedStudentId] = useState(null)

	// Biriktirilmagan ota-onalarni topish
	const availableParents = users.filter(u => u.role === 'parents' && !u.childId)

	const openLinkModal = studentId => {
		setSelectedStudentId(studentId)
		setLinkModalOpen(true)
	}

	return (
		<>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className='w-[50px]'>T/R</TableHead>
						<TableHead>Talaba F.I.O</TableHead>
						<TableHead>Telefon raqami</TableHead>
						<TableHead>Ota-onasi</TableHead>
						<TableHead className='text-center'>Holat</TableHead>
						<TableHead className='text-center w-[80px]'>Amallar</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{students.map((s, i) => {
						const parent = users.find(u => u.id === s.parentId)
						return (
							<TableRow key={s.id}>
								<TableCell className='text-muted-foreground'>{i + 1}</TableCell>
								<TableCell className='font-medium'>
									{s.lastName} {s.firstName}
								</TableCell>
								<TableCell>{s.phone}</TableCell>
								<TableCell>
									{parent ? (
										<span className='text-sm font-medium text-primary'>
											{parent.lastName} {parent.firstName}
										</span>
									) : (
										<Button
											variant='outline'
											size='sm'
											className='h-7 text-xs gap-1'
											onClick={() => openLinkModal(s.id)}
										>
											<LinkIcon className='h-3 w-3' /> Biriktirish
										</Button>
									)}
								</TableCell>
								<TableCell className='text-center'>
									<Badge className='bg-emerald-500/10 text-emerald-500'>
										Faol
									</Badge>
								</TableCell>
								<TableCell className='text-center'>
									<ActionsMenu />
								</TableCell>
							</TableRow>
						)
					})}
				</TableBody>
			</Table>

			{/* Biriktirish Modali */}
			<Dialog open={linkModalOpen} onOpenChange={setLinkModalOpen}>
				<DialogContent className='sm:max-w-md'>
					<DialogHeader>
						<DialogTitle>Ota-onani biriktirish</DialogTitle>
						<DialogDescription>
							O'quvchiga biriktirilmagan ota-onalardan birini tanlang.
						</DialogDescription>
					</DialogHeader>
					<div className='space-y-4 pt-4'>
						<div className='relative'>
							<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
							<Input placeholder='Qidirish...' className='pl-9' />
						</div>
						<div className='max-h-[300px] overflow-y-auto space-y-2'>
							{availableParents.map(p => (
								<div
									key={p.id}
									className='flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50'
								>
									<div>
										<p className='font-medium text-sm'>
											{p.lastName} {p.firstName}
										</p>
										<p className='text-xs text-muted-foreground'>
											{p.gender === 'erkak' ? 'Ota' : 'Ona'} | {p.phone}
										</p>
									</div>
									<Button
										size='sm'
										onClick={() => {
											linkUsers(selectedStudentId, p.id)
											setLinkModalOpen(false)
										}}
									>
										Biriktirish
									</Button>
								</div>
							))}
							{availableParents.length === 0 && (
								<p className='text-center text-sm text-muted-foreground py-4'>
									Bo'sh ota-onalar topilmadi.
								</p>
							)}
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</>
	)
}

export function ParentsTable({ users, searchTerm, linkUsers }) {
	const parents = users.filter(
		u =>
			u.role === 'parents' &&
			`${u.firstName} ${u.lastName}`
				.toLowerCase()
				.includes(searchTerm.toLowerCase()),
	)
	const [linkModalOpen, setLinkModalOpen] = useState(false)
	const [selectedParentId, setSelectedParentId] = useState(null)

	// Biriktirilmagan o'quvchilarni topish
	const availableStudents = users.filter(
		u => u.role === 'students' && !u.parentId,
	)

	const openLinkModal = parentId => {
		setSelectedParentId(parentId)
		setLinkModalOpen(true)
	}

	return (
		<>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead className='w-[50px]'>T/R</TableHead>
						<TableHead>Ota / Ona F.I.O</TableHead>
						<TableHead>Farzandi</TableHead>
						<TableHead className='text-center'>Holat</TableHead>
						<TableHead className='text-center w-[80px]'>Amallar</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{parents.map((p, i) => {
						const child = users.find(u => u.id === p.childId)
						const typeLabel = p.gender === 'erkak' ? 'Ota' : 'Ona'
						return (
							<TableRow key={p.id}>
								<TableCell className='text-muted-foreground'>{i + 1}</TableCell>
								<TableCell>
									<div className='font-medium'>
										{p.lastName} {p.firstName}
									</div>
									<div className='text-xs text-muted-foreground'>
										{typeLabel} | {p.phone}
									</div>
								</TableCell>
								<TableCell>
									{child ? (
										<span className='text-sm font-medium text-primary'>
											{child.lastName} {child.firstName}
										</span>
									) : (
										<Button
											variant='outline'
											size='sm'
											className='h-7 text-xs gap-1'
											onClick={() => openLinkModal(p.id)}
										>
											<LinkIcon className='h-3 w-3' /> Biriktirish
										</Button>
									)}
								</TableCell>
								<TableCell className='text-center'>
									<Badge className='bg-emerald-500/10 text-emerald-500'>
										Faol
									</Badge>
								</TableCell>
								<TableCell className='text-center'>
									<ActionsMenu />
								</TableCell>
							</TableRow>
						)
					})}
				</TableBody>
			</Table>

			<Dialog open={linkModalOpen} onOpenChange={setLinkModalOpen}>
				<DialogContent className='sm:max-w-md'>
					<DialogHeader>
						<DialogTitle>Farzandni biriktirish</DialogTitle>
						<DialogDescription>
							Ushbu ota-onaga farzandni biriktiring.
						</DialogDescription>
					</DialogHeader>
					<div className='space-y-4 pt-4'>
						<div className='relative'>
							<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
							<Input placeholder="O'quvchi qidirish..." className='pl-9' />
						</div>
						<div className='max-h-[300px] overflow-y-auto space-y-2'>
							{availableStudents.map(s => (
								<div
									key={s.id}
									className='flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50'
								>
									<div>
										<p className='font-medium text-sm'>
											{s.lastName} {s.firstName}
										</p>
										<p className='text-xs text-muted-foreground'>{s.phone}</p>
									</div>
									<Button
										size='sm'
										onClick={() => {
											linkUsers(s.id, selectedParentId)
											setLinkModalOpen(false)
										}}
									>
										Biriktirish
									</Button>
								</div>
							))}
							{availableStudents.length === 0 && (
								<p className='text-center text-sm text-muted-foreground py-4'>
									Bo'sh o'quvchilar topilmadi.
								</p>
							)}
						</div>
					</div>
				</DialogContent>
			</Dialog>
		</>
	)
}
