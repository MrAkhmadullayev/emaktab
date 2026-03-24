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
import { Input } from '@/components/ui/input'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { MapPin, School, Search, Users as UsersIcon } from 'lucide-react'
import { useRouter } from 'next/navigation'

const activeSchools = [
	{
		id: 'SCH-001',
		name: '1-IDUM (Ixtisoslashtirilgan)',
		region: 'Toshkent shahar',
		students: 1250,
		teachers: 85,
	},
	{
		id: 'SCH-002',
		name: '71-maktab',
		region: 'Toshkent viloyati',
		students: 840,
		teachers: 60,
	},
	{
		id: 'SCH-003',
		name: 'Prezident maktabi',
		region: 'Samarqand viloyati',
		students: 450,
		teachers: 45,
	},
]

export function SchoolsListForUsers() {
	const router = useRouter()

	const handleSchoolClick = schoolId => {
		// Maktab bosilganda avtomatik 'teachers' tabiga o'tkazadi
		router.push(
			`/dashboards/admin/users/actions?action=users&role=teachers&school=${schoolId}`,
		)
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
						<BreadcrumbPage>Foydalanuvchilar (Maktabni tanlang)</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div>
				<h2 className='text-3xl font-bold tracking-tight'>Maktabni tanlang</h2>
				<p className='text-muted-foreground mt-1'>
					Foydalanuvchilarni ko'rish va boshqarish uchun kerakli ta'lim
					muassasasini tanlang.
				</p>
			</div>

			<div className='rounded-xl border bg-card shadow-sm'>
				<div className='flex items-center justify-between border-b p-4'>
					<div className='relative w-full max-w-sm'>
						<Search className='absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground' />
						<Input placeholder='Maktab qidirish...' className='pl-9' />
					</div>
				</div>

				<Table>
					<TableHeader>
						<TableRow className='bg-muted/50'>
							<TableHead className='w-[60px] text-center'>T/R</TableHead>
							<TableHead>Maktab nomi</TableHead>
							<TableHead>Hudud</TableHead>
							<TableHead className='text-center'>Xodimlar</TableHead>
							<TableHead className='text-center'>Holat</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{activeSchools.map((school, index) => (
							<TableRow
								key={school.id}
								onClick={() => handleSchoolClick(school.id)}
								className='cursor-pointer hover:bg-muted/50 transition-colors'
							>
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
										<MapPin className='h-3.5 w-3.5' />{' '}
										<span className='text-sm'>{school.region}</span>
									</div>
								</TableCell>
								<TableCell className='text-center font-medium'>
									<div className='flex items-center justify-center gap-1.5'>
										<UsersIcon className='h-3.5 w-3.5 text-muted-foreground' />
										{school.teachers + school.students} kishi
									</div>
								</TableCell>
								<TableCell className='text-center'>
									<Badge className='bg-emerald-500/10 text-emerald-500'>
										Faol
									</Badge>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</div>
		</div>
	)
}
