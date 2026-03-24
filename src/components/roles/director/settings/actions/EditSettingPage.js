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
import { ArrowLeft, BookOpen, DoorOpen, Loader2, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function EditSettingPage({ id, tab }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const isSubject = tab === 'subjects'

	const [formData, setFormData] = useState({
		name: '',
		code: '',
		capacity: '',
		type: '',
	})

	useEffect(() => {
		const fetchData = async () => {
			await new Promise(res => setTimeout(res, 600))
			setFormData(
				isSubject
					? { name: 'Ona tili va adabiyot', code: 'ONAT', type: 'gumanitar' }
					: { name: '12-xona', capacity: '30', type: 'oddiy' },
			)
			setLoading(false)
		}
		fetchData()
	}, [id, isSubject])

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 800))
		alert(`${isSubject ? 'Fan' : 'Xona'} tahrirlandi!`)
		router.push(`/dashboards/director/settings?tab=${tab}`)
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
						<BreadcrumbLink href={`/dashboards/director/settings?tab=${tab}`}>
							Maktab sozlamalari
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
						{isSubject ? 'Fanni' : 'Xonani'} tahrirlash
					</h2>
					<p className='text-muted-foreground mt-1'>
						ID: <strong className='text-foreground'>{id}</strong>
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
							)}{' '}
							Ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						{isSubject ? (
							<>
								<div className='space-y-2 md:col-span-2'>
									<Label>Fan to'liq nomi *</Label>
									<Input
										required
										value={formData.name}
										onChange={e =>
											setFormData({ ...formData, name: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>Qisqartmasi *</Label>
									<Input
										required
										value={formData.code}
										onChange={e =>
											setFormData({ ...formData, code: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>Fan turi *</Label>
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
										</SelectContent>
									</Select>
								</div>
							</>
						) : (
							<>
								<div className='space-y-2 md:col-span-2'>
									<Label>Xona nomi yoki raqami *</Label>
									<Input
										required
										value={formData.name}
										onChange={e =>
											setFormData({ ...formData, name: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>Sig'imi (O'quvchilar soni) *</Label>
									<Input
										required
										type='number'
										min='1'
										value={formData.capacity}
										onChange={e =>
											setFormData({ ...formData, capacity: e.target.value })
										}
									/>
								</div>
								<div className='space-y-2'>
									<Label>Xona turi *</Label>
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
