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
	Edit,
	Info,
	Link as LinkIcon,
	Loader2,
	Phone,
	ShieldCheck,
	User,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const TAB_CONFIG = {
	xodimlar: { title: 'Xodim', roleLabel: 'Lavozimi' },
	students: { title: "O'quvchi", roleLabel: 'Sinfi' },
	parents: { title: 'Ota-ona', roleLabel: null },
}

export function ViewUserPage({ id, role }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [user, setUser] = useState(null)

	const config = TAB_CONFIG[role] || TAB_CONFIG['xodimlar']

	useEffect(() => {
		const fetchUserData = async () => {
			await new Promise(res => setTimeout(res, 600))

			setUser({
				id,
				name:
					role === 'xodimlar'
						? 'Aliyev Botir'
						: role === 'students'
							? 'Rustamov Umid'
							: 'Rustamov Alisher',
				phone: '+998 90 123 45 67',
				gender: 'erkak',
				status: 'active',
				specificField:
					role === 'xodimlar'
						? "Matematika o'qituvchisi"
						: role === 'students'
							? '11-A'
							: null,

				// Bog'langan shaxslar (Relation)
				linkedPerson:
					role === 'students'
						? { id: 'P-1', name: 'Rustamov Alisher', relation: 'Otasi' }
						: role === 'parents'
							? { id: 'S-1', name: 'Rustamov Umid', relation: 'Farzandi' }
							: null,
			})

			setLoading(false)
		}
		fetchUserData()
	}, [id, role])

	if (loading || !user)
		return (
			<div className='flex h-[60vh] items-center justify-center'>
				<Loader2 className='h-10 w-10 animate-spin text-primary' />
			</div>
		)

	return (
		<div className='flex flex-col gap-8 max-w-5xl mx-auto pb-10 w-full'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href={`/dashboards/director/users?actions=${role}`}>
							Foydalanuvchilar
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>{user.name}</BreadcrumbPage>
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
						<h2 className='text-3xl font-bold tracking-tight'>{user.name}</h2>
						<div className='flex items-center gap-3 mt-2'>
							<Badge variant='outline' className='text-sm shadow-sm'>
								{config.title}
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
						router.push(`/dashboards/director/users?actions=${role}&edit=${id}`)
					}
					className='gap-2 shadow-sm'
				>
					<Edit className='h-4 w-4' /> Tahrirlash
				</Button>
			</div>

			<div className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
				{/* Shaxsiy Ma'lumotlar */}
				<Card className='shadow-sm lg:col-span-2'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<User className='h-5 w-5 text-primary' /> Shaxsiy ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid sm:grid-cols-2 gap-6'>
						<div>
							<span className='text-sm font-medium text-muted-foreground'>
								To'liq ismi
							</span>
							<p className='font-medium text-lg mt-1'>{user.name}</p>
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
						{config.roleLabel && (
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									{config.roleLabel}
								</span>
								<p className='font-medium text-lg mt-1 flex items-center gap-2'>
									<ShieldCheck className='h-4 w-4 text-muted-foreground' />{' '}
									{user.specificField}
								</p>
							</div>
						)}
					</CardContent>
				</Card>

				{/* Bog'liqlik (Relation) & Tizim Info */}
				<Card className='shadow-sm bg-primary/5 border-primary/10'>
					<CardHeader>
						<CardTitle className='text-lg flex items-center gap-2'>
							<Info className='h-5 w-5 text-primary' /> Tizim ma'lumotlari
						</CardTitle>
					</CardHeader>
					<CardContent className='space-y-4'>
						{/* O'quvchi yoki ota-ona bo'lsa qarindoshlik aloqalari ko'rsatiladi */}
						{user.linkedPerson ? (
							<div className='flex flex-col border-b border-primary/10 pb-4'>
								<span className='text-sm font-medium flex items-center gap-2 text-muted-foreground'>
									<LinkIcon className='h-4 w-4 text-primary' /> Biriktirilgan{' '}
									{user.linkedPerson.relation.toLowerCase()}
								</span>
								<span className='font-semibold text-lg mt-1'>
									{user.linkedPerson.name}
								</span>
								<span className='text-sm text-muted-foreground mt-0.5'>
									ID: {user.linkedPerson.id}
								</span>
							</div>
						) : (
							role !== 'xodimlar' && (
								<div className='flex flex-col border-b border-primary/10 pb-4 text-destructive'>
									<span className='text-sm font-medium flex items-center gap-2'>
										<LinkIcon className='h-4 w-4' /> Biriktirilmagan
									</span>
									<span className='text-sm mt-1'>
										Bu foydalanuvchiga tizimda qarindosh biriktirilmagan.
									</span>
								</div>
							)
						)}

						<div className='flex flex-col pt-1'>
							<span className='text-sm font-medium text-muted-foreground'>
								Akkaunt yaratilgan sana
							</span>
							<span className='font-semibold mt-1'>10-Fevral, 2026-yil</span>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	)
}
