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
	ArrowLeft,
	Building,
	CalendarDays,
	Edit,
	GraduationCap,
	MapPin,
	Phone,
	UserCircle,
	Users,
} from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ViewSchool({ id }) {
	const router = useRouter()

	// Real loyihada ID orqali ma'lumot tortib kelinadi
	const school = {
		id,
		name: '1-IDUM (Ixtisoslashtirilgan)',
		region: 'Toshkent shahar',
		district: 'Yunusobod tumani',
		address: "Amir Temur ko'chasi, 12-uy",
		students: 1250,
		teachers: 85,
		status: 'active',
		director: 'Qodirov Rustam Aliyevich',
		phone: '+998 90 123 45 67',
		founded: '1998-yil',
	}

	return (
		<div className='flex flex-col gap-8 max-w-5xl mx-auto pb-10 w-full'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin/schools'>
							Maktablar ro'yxati
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Ma'lumot: {school.name}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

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
						<h2 className='text-3xl font-bold tracking-tight'>{school.name}</h2>
						<div className='flex items-center gap-3 mt-2'>
							<Badge variant='outline' className='text-sm shadow-sm'>
								ID: {school.id}
							</Badge>
							<Badge
								className={
									school.status === 'active'
										? 'bg-emerald-500/10 text-emerald-500'
										: 'bg-red-500/10 text-red-500'
								}
							>
								{school.status === 'active' ? 'Faol' : 'Nofaol'}
							</Badge>
						</div>
					</div>
				</div>

				{/* Tahrirlashga o'tish tugmasi */}
				<Button
					onClick={() =>
						router.push(
							`/dashboards/admin/schools/action?actions=edit&id=${id}`,
						)
					}
					className='gap-2'
				>
					<Edit className='h-4 w-4' /> Tahrirlash
				</Button>
			</div>

			<div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
				{/* Manzil Info */}
				<Card className='shadow-sm lg:col-span-2'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<MapPin className='h-5 w-5 text-primary' /> Manzil ma'lumotlari
						</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='grid grid-cols-2 gap-4'>
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									Viloyat
								</span>
								<p className='font-medium text-lg mt-1'>{school.region}</p>
							</div>
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									Tuman
								</span>
								<p className='font-medium text-lg mt-1'>{school.district}</p>
							</div>
						</div>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Aniq manzil
							</span>
							<p className='font-medium text-lg mt-1'>{school.address}</p>
						</div>
					</CardContent>
				</Card>

				{/* Statistika */}
				<Card className='shadow-sm bg-primary/5 border-primary/10'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<Building className='h-5 w-5 text-primary' /> Muassasa
						</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='flex items-center justify-between border-b border-primary/10 pb-2'>
							<span className='text-sm font-medium flex items-center gap-2'>
								<Users className='h-4 w-4 text-primary' /> O'quvchilar
							</span>
							<span className='font-bold text-lg'>{school.students}</span>
						</div>
						<div className='flex items-center justify-between border-b border-primary/10 pb-2'>
							<span className='text-sm font-medium flex items-center gap-2'>
								<GraduationCap className='h-4 w-4 text-primary' /> O'qituvchilar
							</span>
							<span className='font-bold text-lg'>{school.teachers}</span>
						</div>
						<div className='flex items-center justify-between pb-2'>
							<span className='text-sm font-medium flex items-center gap-2'>
								<CalendarDays className='h-4 w-4 text-primary' /> Tashkil
								etilgan
							</span>
							<span className='font-bold'>{school.founded}</span>
						</div>
					</CardContent>
				</Card>

				{/* Direktor Info */}
				<Card className='shadow-sm md:col-span-2 lg:col-span-3'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<UserCircle className='h-5 w-5 text-primary' /> Rahbariyat
						</CardTitle>
					</CardHeader>
					<CardContent className='grid sm:grid-cols-2 gap-6'>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Direktor ism-sharifi
							</span>
							<p className='font-medium text-lg mt-1'>{school.director}</p>
						</div>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Aloqa raqami
							</span>
							<p className='font-medium text-lg mt-1 flex items-center gap-2'>
								<Phone className='h-4 w-4 text-muted-foreground' />{' '}
								{school.phone}
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
