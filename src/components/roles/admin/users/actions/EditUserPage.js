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

const ROLE_LABELS = {
	teachers: "O'qituvchi",
	students: "O'quvchi",
	parents: 'Ota-ona',
}

export function EditUserPage({ id, role, schoolId }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formData, setFormData] = useState({
		lastName: '',
		firstName: '',
		patronymic: '',
		phone: '',
		gender: '',
		status: 'active',
	})

	useEffect(() => {
		// Haqiqiy loyihada: axios.get(`/api/users/${id}`) ishlatiladi
		const fetchUserData = async () => {
			await new Promise(resolve => setTimeout(resolve, 800)) // Fake API kutish
			setFormData({
				lastName: 'Karimov',
				firstName: 'Rustam',
				patronymic: 'Aliyevich',
				phone: '+998901234567',
				gender: 'erkak',
				status: 'active',
			})
			setLoading(false)
		}
		fetchUserData()
	}, [id])

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 1000)) // Fake API Call
		alert(`Foydalanuvchi (${id}) muvaffaqiyatli tahrirlandi!`)
		router.push(
			`/dashboards/admin/users/actions?action=users&role=${role}&school=${schoolId}`,
		)
	}

	if (loading) {
		return (
			<div className='flex h-[60vh] flex-col items-center justify-center gap-4'>
				<Loader2 className='h-10 w-10 animate-spin text-primary' />
				<p className='text-muted-foreground font-medium'>
					Ma'lumotlar yuklanmoqda...
				</p>
			</div>
		)
	}

	return (
		<div className='flex flex-col gap-8 max-w-4xl mx-auto pb-10 w-full'>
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
						<BreadcrumbPage>Tahrirlash: {id}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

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
					<h2 className='text-3xl font-bold tracking-tight'>
						Foydalanuvchini tahrirlash
					</h2>
					<p className='text-muted-foreground mt-1'>
						Siz tizimdagi <strong className='text-foreground'>{id}</strong>{' '}
						identifikatorli {ROLE_LABELS[role]?.toLowerCase()} ma'lumotlarini
						o'zgartirmoqdasiz.
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<User className='h-5 w-5 text-primary' /> Shaxsiy ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2'>
							<Label>
								Familiyasi <span className='text-destructive'>*</span>
							</Label>
							<Input
								required
								value={formData.lastName}
								onChange={e =>
									setFormData({ ...formData, lastName: e.target.value })
								}
							/>
						</div>
						<div className='space-y-2'>
							<Label>
								Ismi <span className='text-destructive'>*</span>
							</Label>
							<Input
								required
								value={formData.firstName}
								onChange={e =>
									setFormData({ ...formData, firstName: e.target.value })
								}
							/>
						</div>
						<div className='space-y-2'>
							<Label>Otasining ismi</Label>
							<Input
								value={formData.patronymic}
								onChange={e =>
									setFormData({ ...formData, patronymic: e.target.value })
								}
							/>
						</div>

						<div className='space-y-2'>
							<Label>
								Telefon raqami <span className='text-destructive'>*</span>
							</Label>
							<Input
								required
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
								onValueChange={val => setFormData({ ...formData, gender: val })}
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
						<div className='space-y-2'>
							<Label>
								Tizimdagi holati <span className='text-destructive'>*</span>
							</Label>
							<Select
								required
								value={formData.status}
								onValueChange={val => setFormData({ ...formData, status: val })}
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

				<div className='flex justify-end gap-4 pt-4'>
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
