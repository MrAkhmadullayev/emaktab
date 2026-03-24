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
import { ArrowLeft, BookOpen, Save } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const TEACHERS = [
	'Karimova Dilnoza',
	'Aliyev Botir',
	'Eshmatova Guli',
	'Rustamov Alisher',
]

export function CreateClassPage() {
	const router = useRouter()
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [formData, setFormData] = useState({
		name: '',
		shift: '',
		headTeacher: '',
	})

	const handleSubmit = async e => {
		e.preventDefault()
		setIsSubmitting(true)
		await new Promise(res => setTimeout(res, 800))
		alert(`Yangi sinf (${formData.name}) muvaffaqiyatli yaratildi!`)
		router.push('/dashboards/director/classes')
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
						<BreadcrumbLink href='/dashboards/director/classes'>
							Sinflar
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Yangi sinf</BreadcrumbPage>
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
						Yangi sinf shakllantirish
					</h2>
					<p className='text-muted-foreground mt-1'>
						Sinfning asosiy ma'lumotlari va rahbarini belgilang.
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className='space-y-6'>
				<Card className='shadow-sm'>
					<CardHeader>
						<CardTitle className='flex items-center gap-2'>
							<BookOpen className='h-5 w-5 text-primary' /> Sinf ma'lumotlari
						</CardTitle>
					</CardHeader>
					<CardContent className='grid gap-6 md:grid-cols-2'>
						<div className='space-y-2 md:col-span-2'>
							<Label>
								Sinf nomi (Masalan: 11-A){' '}
								<span className='text-destructive'>*</span>
							</Label>
							<Input
								required
								placeholder='11-A'
								value={formData.name}
								onChange={e =>
									setFormData({ ...formData, name: e.target.value })
								}
							/>
						</div>

						<div className='space-y-2'>
							<Label>
								Smena <span className='text-destructive'>*</span>
							</Label>
							<Select
								required
								value={formData.shift}
								onValueChange={v => setFormData({ ...formData, shift: v })}
							>
								<SelectTrigger>
									<SelectValue placeholder='Tanlang' />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value='1'>1-smena (Ertalabki)</SelectItem>
									<SelectItem value='2'>2-smena (Tushki)</SelectItem>
								</SelectContent>
							</Select>
						</div>

						<div className='space-y-2'>
							<Label>
								Sinf rahbari <span className='text-destructive'>*</span>
							</Label>
							<Select
								required
								value={formData.headTeacher}
								onValueChange={v =>
									setFormData({ ...formData, headTeacher: v })
								}
							>
								<SelectTrigger>
									<SelectValue placeholder="O'qituvchini tanlang" />
								</SelectTrigger>
								<SelectContent>
									{TEACHERS.map(t => (
										<SelectItem key={t} value={t}>
											{t}
										</SelectItem>
									))}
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
						<Save className='h-4 w-4' /> Saqlash
					</Button>
				</div>
			</form>
		</div>
	)
}
