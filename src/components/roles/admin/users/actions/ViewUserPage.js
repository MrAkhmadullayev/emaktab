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
	Edit,
	Link as LinkIcon,
	Loader2,
	Phone,
	ShieldCheck,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const ROLE_LABELS = {
	teachers: "O'qituvchi",
	students: "O'quvchi",
	parents: 'Ota-ona',
}

export function ViewUserPage({ id, role, schoolId }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [user, setUser] = useState(null)

	useEffect(() => {
		// API orqali ma'lumot olish
		const fetchUserData = async () => {
			await new Promise(resolve => setTimeout(resolve, 600))
			setUser({
				id: id,
				role: role,
				schoolId: schoolId,
				firstName: 'Rustam',
				lastName: 'Karimov',
				patronymic: 'Botirovich',
				phone: '+998 90 444 55 66',
				gender: 'erkak',
				status: 'active',
				// Agar u ota-ona bo'lsa, farzandi haqida ma'lumot keladi
				linkedPerson:
					role === 'parents'
						? {
								id: 'S-1',
								name: 'Karimov Umid Rustamovich',
								relation: 'Farzandi',
							}
						: role === 'students'
							? {
									id: 'P-1',
									name: 'Karimov Rustam Botirovich',
									relation: 'Otasi',
								}
							: null,
			})
			setLoading(false)
		}
		fetchUserData()
	}, [id, role, schoolId])

	if (loading || !user) {
		return (
			<div className='flex h-[60vh] flex-col items-center justify-center gap-4'>
				<Loader2 className='h-10 w-10 animate-spin text-primary' />
				<p className='text-muted-foreground font-medium'>
					Foydalanuvchi ma'lumotlari yuklanmoqda...
				</p>
			</div>
		)
	}

	const fullName = `${user.lastName} ${user.firstName} ${user.patronymic || ''}`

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
						<BreadcrumbLink href='/dashboards/admin/users'>
							Maktablar
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink
							href={`/dashboards/admin/users/actions?action=users&role=${role}&school=${schoolId}`}
						>
							{schoolId}
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{fullName}</BreadcrumbPage>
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
						<h2 className='text-3xl font-bold tracking-tight'>{fullName}</h2>
						<div className='flex items-center gap-3 mt-2'>
							<Badge variant='outline' className='text-sm shadow-sm'>
								{ROLE_LABELS[role]}
							</Badge>
							<Badge variant='secondary' className='text-sm shadow-sm'>
								ID: {user.id}
							</Badge>
							<Badge
								className={
									user.status === 'active'
										? 'bg-emerald-500/10 text-emerald-500'
										: 'bg-red-500/10 text-red-500'
								}
							>
								{user.status === 'active' ? 'Faol akkaunt' : 'Bloklangan'}
							</Badge>
						</div>
					</div>
				</div>

				<Button
					onClick={() =>
						router.push(
							`/dashboards/admin/users/actions?action=users&role=${role}&school=${schoolId}&edit=${id}`,
						)
					}
					className='gap-2 shadow-sm'
				>
					<Edit className='h-4 w-4' /> Tahrirlash
				</Button>
			</div>

			<div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
				{/* Shaxsiy Ma'lumotlar Card */}
				<Card className='shadow-sm lg:col-span-2'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<User className='h-5 w-5 text-primary' /> Shaxsiy ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid sm:grid-cols-2 gap-6'>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Ism va Familiya
							</span>
							<p className='font-medium text-lg mt-1'>
								{user.lastName} {user.firstName}
							</p>
						</div>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Otasining ismi
							</span>
							<p className='font-medium text-lg mt-1'>
								{user.patronymic || 'Kiritilmagan'}
							</p>
						</div>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Jinsi
							</span>
							<p className='font-medium text-lg mt-1 capitalize'>
								{user.gender}
							</p>
						</div>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								Telefon raqami
							</span>
							<p className='font-medium text-lg mt-1 flex items-center gap-2'>
								<Phone className='h-4 w-4 text-muted-foreground' /> {user.phone}
							</p>
						</div>
					</CardContent>
				</Card>

				{/* Tizim va Maktab ma'lumotlari Card */}
				<Card className='shadow-sm bg-primary/5 border-primary/10'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<ShieldCheck className='h-5 w-5 text-primary' /> Tizim
							ma'lumotlari
						</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						<div className='flex flex-col border-b border-primary/10 pb-3'>
							<span className='text-sm font-medium flex items-center gap-2'>
								<Building className='h-4 w-4 text-primary' /> Biriktirilgan
								maktab
							</span>
							<span className='font-bold text-lg mt-1'>{user.schoolId}</span>
						</div>

						{/* O'quvchi yoki ota-ona bo'lsa qarindoshlik aloqalari ko'rsatiladi */}
						{user.linkedPerson ? (
							<div className='flex flex-col pt-1'>
								<span className='text-sm font-medium flex items-center gap-2'>
									<LinkIcon className='h-4 w-4 text-primary' />{' '}
									{user.linkedPerson.relation}
								</span>
								<span className='font-semibold mt-1'>
									{user.linkedPerson.name}
								</span>
								<span className='text-sm text-muted-foreground mt-0.5'>
									ID: {user.linkedPerson.id}
								</span>
							</div>
						) : (
							role !== 'teachers' && (
								<div className='flex flex-col pt-1 text-destructive'>
									<span className='text-sm font-medium flex items-center gap-2'>
										<LinkIcon className='h-4 w-4' /> Biriktirilmagan
									</span>
									<span className='text-sm mt-1'>
										Bu foydalanuvchiga qarindosh (ota-ona/farzand)
										biriktirilmagan.
									</span>
								</div>
							)
						)}
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
