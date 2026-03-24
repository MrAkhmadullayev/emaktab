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
import { ArrowLeft, Building, Loader2, MapPin, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export function EditSchool({ id }) {
	const router = useRouter()
	const [loading, setLoading] = useState(true)
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formData, setFormData] = useState({
		name: '',
		region: '',
		district: '',
		address: '',
	})

	useEffect(() => {
		// API dan ma'lumot olish simulyatsiyasi
		const fetchSchoolData = async () => {
			await new Promise(resolve => setTimeout(resolve, 800))
			setFormData({
				name: '1-IDUM (Ixtisoslashtirilgan)',
				region: 'Toshkent shahar',
				district: 'Yunusobod tumani',
				address: "Amir Temur ko'chasi, 12-uy",
			})
			setLoading(false)
		}
		fetchSchoolData()
	}, [id])

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(resolve => setTimeout(resolve, 1000))
		alert(`${id} muvaffaqiyatli tahrirlandi!`)
		router.push('/dashboards/admin/schools')
	}

	// Loading holati uchun chiroyli ekran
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
						Maktabni tahrirlash
					</h2>
					<p className='text-muted-foreground mt-1'>
						Siz <span className='font-semibold text-foreground'>{id}</span>{' '}
						identifikatorli maktabni tahrirlayapsiz.
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<Building className='h-5 w-5 text-primary' /> Asosiy
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2 md:col-span-2'>
							<Label>Maktab nomi *</Label>
							<Input
								value={formData.name}
								onChange={e =>
									setFormData({ ...formData, name: e.target.value })
								}
								required
							/>
						</div>
					</CardContent>
				</Card>

				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<MapPin className='h-5 w-5 text-primary' /> Hudud
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2'>
							<Label>Viloyat / Respublika *</Label>
							<Input
								value={formData.region}
								onChange={e =>
									setFormData({ ...formData, region: e.target.value })
								}
								required
							/>
						</div>
						<div className='space-y-2'>
							<Label>Tuman / Shahar *</Label>
							<Input
								value={formData.district}
								onChange={e =>
									setFormData({ ...formData, district: e.target.value })
								}
								required
							/>
						</div>
						<div className='space-y-2 md:col-span-2'>
							<Label>Aniq manzil *</Label>
							<Input
								value={formData.address}
								onChange={e =>
									setFormData({ ...formData, address: e.target.value })
								}
								required
							/>
						</div>
					</CardContent>
				</Card>

				<div className='flex justify-end gap-4 pt-4 border-t'>
					<Button
						type='button'
						variant='ghost'
						onClick={() => router.back()}
						disabled={isSubmitting}
					>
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
