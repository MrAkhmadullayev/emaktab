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
import { ArrowLeft, BookOpen, DoorOpen, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export function CreateSettingPage({ tab }) {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const isSubject = tab === 'subjects'

	// Yaratish uchun boshlang'ich bo'sh state
	const [formData, setFormData] = useState({
		name: '',
		code: '',
		capacity: '',
		type: '',
	})

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)

		// Fake API so'rov yuborish
		await new Promise(res => setTimeout(res, 800))

		alert(`Yangi ${isSubject ? 'fan' : 'xona'} tizimga qo'shildi!`)
		router.push(`/dashboards/director/settings?tab=${tab}`)
	}

	return (
		<div className='flex flex-col gap-8 max-w-4xl mx-auto pb-10 w-full'>
			{/* Navigatsiya (Breadcrumbs) */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/director'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href={`/dashboards/director/settings?tab=${tab}`}>
							Maktab sozlamalari
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Yangi {isSubject ? 'fan' : 'xona'}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* Sarlavha */}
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
						Yangi {isSubject ? 'fan' : 'xona'} qo'shish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Yangi ma'lumotlarni kiritib tizimga saqlang.
					</p>
				</div>
			</div>

			{/* Forma */}
			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-lg'>
							{isSubject ? (
								<BookOpen className='h-5 w-5 text-primary' />
							) : (
								<DoorOpen className='h-5 w-5 text-primary' />
							)}
							{isSubject ? 'Fan' : 'Xona'} ma'lumotlari
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						{/* --- FANLAR UCHUN INPUTLAR --- */}
						{isSubject ? (
							<>
								<div className='space-y-2 md:col-span-2'>
									<Label>
										Fan to'liq nomi <span className='text-destructive'>*</span>
									</Label>
									<Input
										required
										placeholder='Masalan: Ona tili va adabiyot'
										value={formData.name}
										onChange={e =>
											setFormData({ ...formData, name: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>
										Qisqartma (Kod) <span className='text-destructive'>*</span>
									</Label>
									<Input
										required
										placeholder='ONAT'
										value={formData.code}
										onChange={e =>
											setFormData({ ...formData, code: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>
										Fan turi (Yo'nalishi){' '}
										<span className='text-destructive'>*</span>
									</Label>
									<Select
										required
										value={formData.type}
										onValueChange={v => setFormData({ ...formData, type: v })}
									>
										<SelectTrigger>
											<SelectValue placeholder='Tanlang' />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='gumanitar'>Gumanitar</SelectItem>
											<SelectItem value='aniq'>Aniq fanlar</SelectItem>
											<SelectItem value='tabiiy'>Tabiiy fanlar</SelectItem>
											<SelectItem value='xorijiy'>Xorijiy tillar</SelectItem>
											<SelectItem value='amaliy'>Amaliy fanlar</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</>
						) : (
							/* --- XONALAR UCHUN INPUTLAR --- */
							<>
								<div className='space-y-2 md:col-span-2'>
									<Label>
										Xona nomi yoki raqami{' '}
										<span className='text-destructive'>*</span>
									</Label>
									<Input
										required
										placeholder='Masalan: 12-xona'
										value={formData.name}
										onChange={e =>
											setFormData({ ...formData, name: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>
										Sig'imi (O'quvchilar soni){' '}
										<span className='text-destructive'>*</span>
									</Label>
									<Input
										required
										type='number'
										min='1'
										placeholder='30'
										value={formData.capacity}
										onChange={e =>
											setFormData({ ...formData, capacity: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>
										Xona turi <span className='text-destructive'>*</span>
									</Label>
									<Select
										required
										value={formData.type}
										onValueChange={v => setFormData({ ...formData, type: v })}
									>
										<SelectTrigger>
											<SelectValue placeholder='Tanlang' />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='oddiy'>Oddiy sinf xonasi</SelectItem>
											<SelectItem value='laboratoriya'>Laboratoriya</SelectItem>
											<SelectItem value='sport'>Sport zal</SelectItem>
											<SelectItem value='kompyuter'>
												Kompyuter xonasi
											</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</>
						)}
					</CardContent>
				</Card>

				{/* Saqlash tugmalari */}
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
