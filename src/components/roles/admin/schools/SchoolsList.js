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
	DropdownMenuLabel,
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
	Edit,
	Eye,
	MapPin,
	MoreHorizontal,
	Plus,
	School,
	Search,
	Trash2,
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const initialSchoolsData = [
	{
		id: 'SCH-001',
		name: '1-IDUM (Ixtisoslashtirilgan)',
		region: 'Toshkent shahar',
		students: 1250,
		status: 'active',
	},
	{
		id: 'SCH-002',
		name: '71-maktab',
		region: 'Toshkent viloyati',
		students: 840,
		status: 'active',
	},
]

export function SchoolsList() {
	const router = useRouter()
	const [schools, setSchools] = useState(initialSchoolsData)
	const [searchTerm, setSearchTerm] = useState('')
	const [schoolToDelete, setSchoolToDelete] = useState(null)

	const filteredSchools = schools.filter(
		school =>
			school.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			school.id.toLowerCase().includes(searchTerm.toLowerCase()),
	)

	const handleConfirmDelete = () => {
		if (schoolToDelete) {
			setSchools(schools.filter(s => s.id !== schoolToDelete.id))
			setSchoolToDelete(null)
		}
	}

	return (
		<div className='flex flex-col gap-6'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<span className='text-muted-foreground'>Maktablar</span>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Maktablar ro'yxati</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
				<div>
					<h2 className='text-3xl font-bold tracking-tight'>
						Maktablar ro'yxati
					</h2>
					<p className='text-muted-foreground mt-1'>
						Tizimga ulangan barcha maktablarni boshqarish.
					</p>
				</div>

				{/* URL orqali Yaratish sahifasiga o'tish */}
				<Button asChild className='shrink-0 gap-2'>
					<Link href='/dashboards/admin/schools/action?actions=create'>
						<Plus className='h-4 w-4' />
						Yangi maktab
					</Link>
				</Button>
			</div>

			<div className='rounded-xl border bg-card shadow-sm'>
				<div className='flex items-center justify-between border-b p-4'>
					<div className='relative w-full max-w-sm'>
						<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
						<Input
							type='text'
							placeholder='Qidiruv...'
							className='pl-9 bg-background'
							value={searchTerm}
							onChange={e => setSearchTerm(e.target.value)}
						/>
					</div>
				</div>

				<div className='overflow-x-auto'>
					<Table>
						<TableHeader>
							<TableRow className='bg-muted/50'>
								<TableHead className='w-[60px] text-center'>T/R</TableHead>
								<TableHead>Maktab nomi</TableHead>
								<TableHead>Hudud</TableHead>
								<TableHead className='text-right'>O'quvchilar</TableHead>
								<TableHead className='text-center'>Holat</TableHead>
								<TableHead className='w-[80px] text-center'>Amallar</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{filteredSchools.map((school, index) => (
								<TableRow key={school.id}>
									<TableCell className='text-center font-medium text-muted-foreground'>
										{index + 1}
									</TableCell>
									<TableCell className='font-medium'>
										<div className='flex items-center gap-3'>
											<div className='flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary'>
												<School className='h-4 w-4' />
											</div>
											<div className='flex flex-col'>
												<span>{school.name}</span>
												<span className='text-xs text-muted-foreground'>
													{school.id}
												</span>
											</div>
										</div>
									</TableCell>
									<TableCell>
										<div className='flex items-center gap-2 text-muted-foreground'>
											<MapPin className='h-3.5 w-3.5' />
											<span className='text-sm'>{school.region}</span>
										</div>
									</TableCell>
									<TableCell className='text-right font-medium'>
										{school.students}
									</TableCell>
									<TableCell className='text-center'>
										<Badge
											variant='default'
											className='bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20'
										>
											Faol
										</Badge>
									</TableCell>
									<TableCell className='text-center'>
										<DropdownMenu>
											<DropdownMenuTrigger asChild>
												<Button variant='ghost' size='icon'>
													<MoreHorizontal className='h-4 w-4' />
												</Button>
											</DropdownMenuTrigger>
											<DropdownMenuContent align='end' className='w-40'>
												<DropdownMenuLabel>Amallar</DropdownMenuLabel>
												<DropdownMenuSeparator />

												{/* URL orqali Ko'rish va Tahrirlash sahifalariga o'tish */}
												<DropdownMenuItem
													onClick={() =>
														router.push(
															`/dashboards/admin/schools/action?actions=view&id=${school.id}`,
														)
													}
												>
													<Eye className='mr-2 h-4 w-4 text-muted-foreground' />{' '}
													Ko'rish
												</DropdownMenuItem>
												<DropdownMenuItem
													onClick={() =>
														router.push(
															`/dashboards/admin/schools/action?actions=edit&id=${school.id}`,
														)
													}
												>
													<Edit className='mr-2 h-4 w-4 text-muted-foreground' />{' '}
													Tahrirlash
												</DropdownMenuItem>

												<DropdownMenuSeparator />
												<DropdownMenuItem
													className='text-destructive focus:bg-destructive/10 focus:text-destructive'
													onClick={() => setSchoolToDelete(school)}
												>
													<Trash2 className='mr-2 h-4 w-4' /> O'chirish
												</DropdownMenuItem>
											</DropdownMenuContent>
										</DropdownMenu>
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</div>
			</div>

			<AlertDialog
				open={!!schoolToDelete}
				onOpenChange={open => !open && setSchoolToDelete(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle className='flex items-center gap-2 text-destructive'>
							<AlertCircle className='h-5 w-5' /> Tasdiqlang
						</AlertDialogTitle>
						<AlertDialogDescription className='text-base'>
							Haqiqatan ham{' '}
							<strong className='text-foreground'>
								{schoolToDelete?.name}
							</strong>{' '}
							muassasasini o'chirmoqchimisiz?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Bekor qilish</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleConfirmDelete}
							className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
						>
							Ha, o'chirilsin
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
