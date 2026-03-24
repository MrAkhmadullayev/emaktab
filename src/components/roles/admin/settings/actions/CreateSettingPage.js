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

export function CreateSettingPage({ role, schoolId, tab }) {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const isSubject = tab === 'subjects'

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 800))
		alert(`${isSubject ? 'Fan' : 'Xona'} qo'shildi!`)
		router.push(
			`/dashboards/admin/settings/actions?action=settings&role=${role}&school=${schoolId}&tab=${tab}`,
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
						<BreadcrumbLink href='/dashboards/admin/settings'>
							Sozlamalar
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink
							href={`/dashboards/admin/settings/actions?action=settings&role=${role}&school=${schoolId}&tab=${tab}`}
						>
							{isSubject ? 'Fanlar' : 'Xonalar'}
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>
							Yangi {isSubject ? 'fan' : 'xona'} qo'shish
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
						Yangi {isSubject ? 'fan' : 'xona'} qo'shish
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
							{isSubject ? (
								<BookOpen className='h-5 w-5 text-primary' />
							) : (
								<DoorOpen className='h-5 w-5 text-primary' />
							)}
							Asosiy ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						{/* Fanlar uchun maydonlar */}
						{isSubject && (
							<>
								<div className='space-y-2 md:col-span-2'>
									<Label>Fan to'liq nomi *</Label>
									<Input
										required
										placeholder='Masalan: Ona tili va adabiyoti'
									/>
								</div>
								<div className='space-y-2'>
									<Label>Qisqartmasi *</Label>
									<Input required placeholder='Ona tili' />
								</div>
								<div className='space-y-2'>
									<Label>Fan turi *</Label>
									<Select required>
										<SelectTrigger>
											<SelectValue placeholder='Tanlang' />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='gumanitar'>Gumanitar</SelectItem>
											<SelectItem value='aniq'>Aniq fanlar</SelectItem>
											<SelectItem value='tabiiy'>Tabiiy fanlar</SelectItem>
											<SelectItem value='xorijiy'>Xorijiy tillar</SelectItem>
										</SelectContent>
									</Select>
								</div>
							</>
						)}

						{/* Xonalar uchun maydonlar */}
						{!isSubject && (
							<>
								<div className='space-y-2 md:col-span-2'>
									<Label>Xona nomi yoki raqami *</Label>
									<Input
										required
										placeholder='Masalan: 12-xona yoki Kimyo laboratoriyasi'
									/>
								</div>
								<div className='space-y-2'>
									<Label>Sig'imi (O'quvchilar soni) *</Label>
									<Input required type='number' min='1' placeholder='30' />
								</div>
								<div className='space-y-2'>
									<Label>Xona turi *</Label>
									<Select required>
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
