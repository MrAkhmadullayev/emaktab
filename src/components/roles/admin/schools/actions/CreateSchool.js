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
import { ArrowLeft, Building, MapPin, Save, UserCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const UZBEKISTAN_REGIONS = [
	'Toshkent shahri',
	'Toshkent viloyati',
	'Andijon viloyati',
	'Buxoro viloyati',
	"Farg'ona viloyati",
	'Jizzax viloyati',
	'Xorazm viloyati',
	'Namangan viloyati',
	'Navoiy viloyati',
	'Qashqadaryo viloyati',
	"Qoraqalpog'iston Respublikasi",
	'Samarqand viloyati',
	'Sirdaryo viloyati',
	'Surxondaryo viloyati',
]

export function CreateSchool() {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		// Sun'iy API kutish jarayoni (Real loyihada axios/fetch ishlatiladi)
		await new Promise(resolve => setTimeout(resolve, 1000))
		setIsSubmitting(false)

		alert("Yangi maktab muvaffaqiyatli ro'yxatdan o'tkazildi!")
		router.push('/dashboards/admin/schools')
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
						<BreadcrumbPage>Yangi maktab</BreadcrumbPage>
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
						Yangi maktab qo'shish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Tizimga yangi ta'lim muassasasini kiritish formasi.
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<Building className='h-5 w-5 text-primary' /> Asosiy ma'lumotlar
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2 md:col-span-2'>
							<Label>
								Maktab rasmiy nomi <span className='text-destructive'>*</span>
							</Label>
							<Input
								placeholder="Masalan: 71-umumiy o'rta ta'lim maktabi"
								required
							/>
						</div>
					</CardContent>
				</Card>

				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<MapPin className='h-5 w-5 text-primary' /> Hudud va Manzil
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
						<div className='space-y-2'>
							<Label>Davlat</Label>
							<Input
								value="O'zbekiston"
								disabled
								className='bg-muted/50 cursor-not-allowed font-medium'
							/>
						</div>
						<div className='space-y-2'>
							<Label>
								Viloyat / Respublika <span className='text-destructive'>*</span>
							</Label>
							<Select required>
								<SelectTrigger>
									<SelectValue placeholder='Viloyatni tanlang' />
								</SelectTrigger>
								<SelectContent>
									{UZBEKISTAN_REGIONS.map(r => (
										<SelectItem key={r} value={r}>
											{r}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
						<div className='space-y-2'>
							<Label>
								Tuman / Shahar <span className='text-destructive'>*</span>
							</Label>
							<Input placeholder='Masalan: Yunusobod tumani' required />
						</div>
						<div className='space-y-2 md:col-span-2 lg:col-span-3'>
							<Label>
								Aniq manzil <span className='text-destructive'>*</span>
							</Label>
							<Input placeholder="Ko'cha, uy raqami, mo'ljal..." required />
						</div>
					</CardContent>
				</Card>

				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<UserCircle className='h-5 w-5 text-primary' /> Rahbariyat va
							Aloqa
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2'>
							<Label>
								Direktor F.I.O <span className='text-destructive'>*</span>
							</Label>
							<Input placeholder='Masalan: Qodirov Rustam Aliyevich' required />
						</div>
						<div className='space-y-2'>
							<Label>
								Maktab telefon raqami{' '}
								<span className='text-destructive'>*</span>
							</Label>
							<div className='relative'>
								<span className='absolute left-3 top-2.5 text-muted-foreground text-sm'>
									+998
								</span>
								<Input
									type='tel'
									placeholder='90 123 45 67'
									className='pl-12'
									required
									maxLength={12}
								/>
							</div>
						</div>
					</CardContent>
				</Card>

				<div className='flex items-center justify-end gap-4 pt-4'>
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
						<Save className='h-4 w-4' />
						{isSubmitting ? 'Saqlanmoqda...' : 'Maktabni saqlash'}
					</Button>
				</div>
			</form>
		</div>
	)
}
