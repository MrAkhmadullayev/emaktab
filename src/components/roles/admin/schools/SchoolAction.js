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
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '@/components/ui/card'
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
import { useRouter, useSearchParams } from 'next/navigation'

// O'zbekiston viloyatlari ro'yxati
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

export function SchoolAction() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const actionType = searchParams.get('actions')
	const isCreate = actionType === 'create'

	const handleSubmit = e => {
		e.preventDefault()
		// Bu yerda form datani yig'ib Backend'ga yuborish mantiqi yoziladi
		alert("Maktab ma'lumotlari muvaffaqiyatli saqlandi!")
		router.push('/dashboards/admin/schools')
	}

	return (
		<div className='flex flex-col gap-8 max-w-5xl mx-auto pb-10'>
			{/* Breadcrumb qismi */}
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<span className='text-muted-foreground'>Maktablar</span>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/admin/schools'>
							Maktablar ro'yxati
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>
							{isCreate ? 'Yangi maktab' : 'Tahrirlash'}
						</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			{/* Sarlavha qismi */}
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
						{isCreate
							? "Yangi maktab ro'yxatdan o'tkazish"
							: 'Maktabni tahrirlash'}
					</h2>
					<p className='text-muted-foreground mt-1'>
						Tizimga yangi ta'lim muassasasini qo'shish uchun quyidagi
						ma'lumotlarni to'ldiring.
					</p>
				</div>
			</div>

			{/* Forma qismi */}
			<form onSubmit={handleSubmit} className='space-y-6'>
				{/* 1. Asosiy ma'lumotlar Card */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<Building className='h-5 w-5 text-primary' />
							Asosiy ma'lumotlar
						</CardTitle>
						<CardDescription>
							Maktabning rasmiy nomi va turini kiriting.
						</CardDescription>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2 md:col-span-2 lg:col-span-1'>
							<Label htmlFor='schoolName'>
								Maktab nomi <span className='text-destructive'>*</span>
							</Label>
							<Input
								id='schoolName'
								placeholder="Masalan: 71-umumiy o'rta ta'lim maktabi"
								required
							/>
						</div>
					</CardContent>
				</Card>

				{/* 2. Manzil Card */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<MapPin className='h-5 w-5 text-primary' />
							Hudud va Manzil
						</CardTitle>
						<CardDescription>
							Maktab joylashgan geografik hududni belgilang.
						</CardDescription>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2 lg:grid-cols-3'>
						<div className='space-y-2'>
							<Label>Davlat</Label>
							{/* O'zbekiston default va o'zgartirib bo'lmaydigan qilib qo'yildi */}
							<Input
								value="O'zbekiston"
								disabled
								className='bg-muted/50 cursor-not-allowed font-medium text-muted-foreground'
							/>
						</div>

						<div className='space-y-2'>
							<Label htmlFor='region'>
								Viloyat / Respublika <span className='text-destructive'>*</span>
							</Label>
							<Select required>
								<SelectTrigger id='region' className='w-full'>
									<SelectValue placeholder='Viloyatni tanlang' />
								</SelectTrigger>
								<SelectContent>
									{UZBEKISTAN_REGIONS.map(region => (
										<SelectItem key={region} value={region}>
											{region}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>

						<div className='space-y-2'>
							<Label htmlFor='district'>
								Tuman / Shahar <span className='text-destructive'>*</span>
							</Label>
							<Input
								id='district'
								placeholder='Masalan: Yunusobod tumani'
								required
							/>
						</div>

						<div className='space-y-2 md:col-span-2 lg:col-span-3'>
							<Label htmlFor='address'>
								Aniq manzil <span className='text-destructive'>*</span>
							</Label>
							<Input
								id='address'
								placeholder="Ko'cha, uy raqami, mo'ljal..."
								required
							/>
						</div>
					</CardContent>
				</Card>

				{/* 3. Rahbariyat ma'lumotlari Card */}
				<Card className='shadow-sm border-border/50'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2 text-xl'>
							<UserCircle className='h-5 w-5 text-primary' />
							Rahbariyat va Aloqa
						</CardTitle>
						<CardDescription>
							Maktab direktori va muassasa bilan bog'lanish ma'lumotlari.
						</CardDescription>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2'>
							<Label htmlFor='directorName'>
								Direktor F.I.O <span className='text-destructive'>*</span>
							</Label>
							<Input
								id='directorName'
								placeholder='Masalan: Qodirov Rustam Aliyevich'
								required
							/>
						</div>

						<div className='space-y-2'>
							<Label htmlFor='phone'>
								Maktab / Direktor raqami{' '}
								<span className='text-destructive'>*</span>
							</Label>
							<div className='relative'>
								<span className='absolute left-3 top-2.5 text-muted-foreground text-sm'>
									+998
								</span>
								<Input
									id='phone'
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

				{/* 4. Action Buttons (Bottom Bar) */}
				<div className='flex items-center justify-end gap-4 pt-4 border-t'>
					<Button
						type='button'
						variant='ghost'
						onClick={() => router.back()}
						className='px-6'
					>
						Bekor qilish
					</Button>
					<Button type='submit' className='px-8 gap-2 h-11 shadow-md'>
						<Save className='h-4 w-4' />
						{isCreate ? 'Maktabni saqlash' : "O'zgarishlarni saqlash"}
					</Button>
				</div>
			</form>
		</div>
	)
}
