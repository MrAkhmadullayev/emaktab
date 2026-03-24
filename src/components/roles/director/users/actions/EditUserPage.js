'use client'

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
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { ArrowLeft, Loader2, Save, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

const TAB_CONFIG = {
	xodimlar: { title: 'Xodim', roleLabel: 'Lavozimi' },
	students: { title: "O'quvchi", roleLabel: 'Sinfi' },
	parents: { title: 'Ota-ona', roleLabel: null },
}

const JOB_ROLES = [
	"Matematika o'qituvchisi",
	'Ona tili va adabiyot',
	'Ingliz tili',
	'Fizika',
	"Direktor o'rinbosari",
	'Psixolog',
	'Kutubxonachi',
]
const CLASSES = ['1-A', '1-B', '5-A', '5-B', '9-A', '11-A', '11-B']

export function EditUserPage({ id, role }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [isSubmitting, setIsSubmitting] = useState(false)

	const [formData, setFormData] = useState({
		name: '',
		phone: '',
		gender: '',
		status: 'active',
		specificField: '',
	})

	const config = TAB_CONFIG[role] || TAB_CONFIG['xodimlar']
	const isPhoneRequired = role !== 'students'

	useEffect(() => {
		// API Fetch simulyatsiyasi
		const fetchUserData = async () => {
			await new Promise(res => setTimeout(res, 800))

			setFormData({
				name:
					role === 'xodimlar'
						? 'Aliyev Botir'
						: role === 'students'
							? 'Rustamov Umid'
							: 'Rustamov Alisher',
				phone: role === 'students' ? '' : '+998 90 123 45 67', // O'quvchida raqam bo'lmasligi ham mumkin
				gender: 'erkak',
				status: 'active',
				// Select ro'yxatida aniq mos keladigan nom bo'lishi kerak
				specificField:
					role === 'xodimlar'
						? "Matematika o'qituvchisi"
						: role === 'students'
							? '11-A'
							: '',
			})
			setLoading(false)
		}
		fetchUserData()
	}, [id, role])

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 1000))
		alert(`${id} muvaffaqiyatli tahrirlandi!`)
		router.push(`/dashboards/director/users?actions=${role}`)
	}

	if (loading)
		return (
			<div className='flex h-[60vh] items-center justify-center'>
				<Loader2 className='h-10 w-10 animate-spin text-primary' />
			</div>
		)

	return (
		<div className='flex flex-col gap-8 max-w-4xl mx-auto pb-10 w-full'>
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
						<BreadcrumbPage>Tahrirlash: {id}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex items-center gap-4 border-b pb-6'>
				<Button
					variant='outline'
					size='icon'
					onClick={() => router.back()}
					className='rounded-full shadow-sm'
				>
					<ArrowLeft className='h-4 w-4' />
				</Button>
				<div>
					<h2 className='text-3xl font-bold tracking-tight'>
						{config.title}ni tahrirlash
					</h2>
					<p className='text-muted-foreground mt-1'>
						ID: <strong className='text-foreground'>{id}</strong> ma'lumotlarini
						o'zgartirmoqdasiz.
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm border-border/50'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<User className='h-5 w-5 text-primary' /> Shaxsiy ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2 md:col-span-2'>
							<Label>
								To'liq ism-sharifi (F.I.O){' '}
								<span className='text-destructive'>*</span>
							</Label>
							<Input
								required
								value={formData.name}
								onChange={e =>
									setFormData({ ...formData, name: e.target.value })
								}
							/>
						</div>

						<div className='space-y-2'>
							<Label>
								Telefon raqami{' '}
								{isPhoneRequired && <span className='text-destructive'>*</span>}
							</Label>
							<Input
								required={isPhoneRequired}
								type='tel'
								value={formData.phone}
								onChange={e =>
									setFormData({ ...formData, phone: e.target.value })
								}
							/>
						</div>

						<div className='space-y-2'>
							<Label>
								Jinsi <span className='text-destructive'>*</span>
							</Label>
							<Select
								required
								value={formData.gender}
								onValueChange={v => setFormData({ ...formData, gender: v })}
							>
								<SelectTrigger>
									<SelectValue placeholder='Tanlang' />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value='erkak'>Erkak</SelectItem>
									<SelectItem value='ayol'>Ayol</SelectItem>
								</SelectContent>
							</Select>
						</div>

						{/* Dinamik Select'lar */}
						{role === 'xodimlar' && (
							<div className='space-y-2 md:col-span-2'>
								<Label>
									Lavozimi <span className='text-destructive'>*</span>
								</Label>
								<Select
									required
									value={formData.specificField}
									onValueChange={v =>
										setFormData({ ...formData, specificField: v })
									}
								>
									<SelectTrigger>
										<SelectValue placeholder='Lavozimni tanlang' />
									</SelectTrigger>
									<SelectContent>
										{JOB_ROLES.map(roleName => (
											<SelectItem key={roleName} value={roleName}>
												{roleName}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						)}

						{role === 'students' && (
							<div className='space-y-2 md:col-span-2'>
								<Label>
									Sinfi <span className='text-destructive'>*</span>
								</Label>
								<Select
									required
									value={formData.specificField}
									onValueChange={v =>
										setFormData({ ...formData, specificField: v })
									}
								>
									<SelectTrigger>
										<SelectValue placeholder='Sinfni tanlang' />
									</SelectTrigger>
									<SelectContent>
										{CLASSES.map(cls => (
											<SelectItem key={cls} value={cls}>
												{cls} sinfi
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>
						)}

						<div className='space-y-2 md:col-span-2 border-t pt-4 mt-2'>
							<Label>
								Tizimdagi holati <span className='text-destructive'>*</span>
							</Label>
							<Select
								required
								value={formData.status}
								onValueChange={v => setFormData({ ...formData, status: v })}
							>
								<SelectTrigger>
									<SelectValue placeholder='Holati' />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value='active'>Faol</SelectItem>
									<SelectItem value='inactive'>Nofaol (Bloklangan)</SelectItem>
								</SelectContent>
							</Select>
						</div>
					</CardContent>
				</Card>

				<div className='flex justify-end gap-4 pt-4 border-t'>
					<Button type='button' variant='ghost' onClick={() => router.back()}>
						Bekor qilish
					</Button>
					<Button
						type='submit'
						className='gap-2 shadow-md'
						disabled={isSubmitting}
					>
						<Save className='h-4 w-4' />{' '}
						{isSubmitting ? 'Saqlanmoqda...' : "O'zgarishlarni saqlash"}
					</Button>
				</div>
			</form>
		</div>
	)
}
