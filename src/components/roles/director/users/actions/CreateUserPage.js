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
import { ArrowLeft, Save, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const TAB_CONFIG = {
	xodimlar: { title: 'Xodim', roleLabel: 'Lavozimi' },
	students: { title: "O'quvchi", roleLabel: 'Sinfi' },
	parents: { title: 'Ota-ona', roleLabel: null },
}

// Demo Ma'lumotlar (Bular API dan tortib kelinishi kerak)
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

export function CreateUserPage({ role }) {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formData, setFormData] = useState({
		name: '',
		phone: '',
		gender: '',
		specificField: '', // specificField - lavozim yoki sinf uchun ishlatiladi
	})

	const config = TAB_CONFIG[role] || TAB_CONFIG['xodimlar']

	// O'quvchilar uchun telefon raqami majburiy emas
	const isPhoneRequired = role !== 'students'

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 800))
		alert(`Yangi ${config.title.toLowerCase()} tizimga qo'shildi!`)
		router.push(`/dashboards/director/users?actions=${role}`)
	}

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
						<BreadcrumbPage>Yangi {config.title.toLowerCase()}</BreadcrumbPage>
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
						Yangi {config.title} qo'shish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Shaxsiy ma'lumotlarni to'ldiring.
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm border-border/50'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<User className='h-5 w-5 text-primary' /> Ma'lumotlar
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
								placeholder='Masalan: Aliyev Botir'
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
								placeholder='+998 90 123 45 67'
								value={formData.phone}
								onChange={e =>
									setFormData({ ...formData, phone: e.target.value })
								}
							/>
							{!isPhoneRequired && (
								<p className='text-xs text-muted-foreground'>
									O'quvchilar uchun majburiy emas
								</p>
							)}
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
						{isSubmitting ? 'Saqlanmoqda...' : 'Saqlash'}
					</Button>
				</div>
			</form>
		</div>
	)
}
