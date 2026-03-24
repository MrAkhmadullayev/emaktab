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
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { ArrowLeft, Save, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const ROLE_LABELS = {
	teachers: "O'qituvchi",
	students: "O'quvchi",
	parents: 'Ota-ona',
}

export function CreateUserPage({ role, schoolId }) {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formData, setFormData] = useState({
		lastName: '',
		firstName: '',
		patronymic: '',
		phone: '',
		gender: '',
		role: role,
		isAlsoParent: false,
	})

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 1000)) // Fake API Call
		alert('Foydalanuvchi muvaffaqiyatli saqlandi!')
		router.push(
			`/dashboards/admin/users/actions?action=users&role=${role}&school=${schoolId}`,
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
						<BreadcrumbPage>
							Yangi {ROLE_LABELS[role]?.toLowerCase()}
						</BreadcrumbPage>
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
						Yangi {ROLE_LABELS[role]} qo'shish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Maktab: <strong className='text-foreground'>{schoolId}</strong>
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
						<div className='space-y-2 md:col-span-2'>
							<Label>
								Tizimdagi Roli <span className='text-destructive'>*</span>
							</Label>
							<Select
								value={formData.role}
								onValueChange={val => setFormData({ ...formData, role: val })}
							>
								<SelectTrigger>
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value='teachers'>O'qituvchi</SelectItem>
									<SelectItem value='students'>O'quvchi</SelectItem>
									<SelectItem value='parents'>Ota-ona</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className='space-y-2 md:col-span-2'>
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
								placeholder='+998'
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

						{formData.role === 'teachers' && (
							<div className='flex items-center space-x-2 md:col-span-2 bg-primary/5 p-4 rounded-lg border border-primary/10 mt-2'>
								<Checkbox
									id='isParent'
									checked={formData.isAlsoParent}
									onCheckedChange={checked =>
										setFormData({ ...formData, isAlsoParent: checked })
									}
								/>
								<label
									htmlFor='isParent'
									className='text-sm font-medium leading-none cursor-pointer'
								>
									Bu xodimni "Ota-ona" rolida ham tizimdan ro'yxatdan o'tkazish
								</label>
							</div>
						)}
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
						{isSubmitting ? 'Saqlanmoqda...' : 'Saqlash'}
					</Button>
				</div>
			</form>
		</div>
	)
}
