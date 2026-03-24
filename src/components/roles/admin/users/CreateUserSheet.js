'use client'

import { Button } from '@/components/ui/button'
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
import {
	Sheet,
	SheetContent,
	SheetDescription,
	SheetFooter,
	SheetHeader,
	SheetTitle,
} from '@/components/ui/sheet'
import { Save } from 'lucide-react'
import { useEffect, useState } from 'react'

export function CreateUserSheet({
	isOpen,
	onClose,
	currentRole,
	schoolId,
	onAddUser,
}) {
	const [formData, setFormData] = useState({
		lastName: '',
		firstName: '',
		patronymic: '',
		phone: '',
		gender: '',
		role: currentRole,
		isAlsoParent: false,
	})

	// Modal ochilganda default rolni yangilash
	useEffect(() => {
		if (isOpen)
			setFormData(prev => ({ ...prev, role: currentRole, isAlsoParent: false }))
	}, [isOpen, currentRole])

	const handleSubmit = e => {
		e.preventDefault()
		onAddUser({
			...formData,
			status: 'active',
			schoolId,
			parentId: null,
			childId: null,
		})

		// Agar o'qituvchi ota-ona bo'lsa, ikkinchi akkauntni ham ochamiz
		if (formData.role === 'teachers' && formData.isAlsoParent) {
			onAddUser({
				...formData,
				role: 'parents',
				status: 'active',
				schoolId,
				parentId: null,
				childId: null,
			})
		}

		onClose()
		setFormData({
			lastName: '',
			firstName: '',
			patronymic: '',
			phone: '',
			gender: '',
			role: currentRole,
			isAlsoParent: false,
		})
	}

	return (
		<Sheet open={isOpen} onOpenChange={onClose}>
			<SheetContent className='sm:max-w-lg overflow-y-auto'>
				<SheetHeader className='mb-6'>
					<SheetTitle>Yangi foydalanuvchi qo'shish</SheetTitle>
					<SheetDescription>
						Tizimga yangi shaxs ma'lumotlarini kiriting.
					</SheetDescription>
				</SheetHeader>

				<form onSubmit={handleSubmit} className='space-y-6'>
					<div className='grid gap-4 md:grid-cols-2'>
						<div className='space-y-2 md:col-span-2'>
							<Label>Maktab (Avtomatik)</Label>
							<Input
								value={schoolId}
								disabled
								className='bg-muted font-medium'
							/>
						</div>
						<div className='space-y-2 md:col-span-2'>
							<Label>Rol</Label>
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
							<Label>Familiyasi *</Label>
							<Input
								required
								value={formData.lastName}
								onChange={e =>
									setFormData({ ...formData, lastName: e.target.value })
								}
							/>
						</div>
						<div className='space-y-2'>
							<Label>Ismi *</Label>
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
							<Label>Telefon raqami *</Label>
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
							<Label>Jinsi *</Label>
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
							<div className='flex items-center space-x-2 md:col-span-2 bg-primary/5 p-3 rounded-md border border-primary/10 mt-2'>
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
									Bu xodimni "Ota-ona" rolida ham ro'yxatdan o'tkazish
								</label>
							</div>
						)}
					</div>

					<SheetFooter className='mt-8 border-t pt-4'>
						<Button type='button' variant='ghost' onClick={onClose}>
							Bekor qilish
						</Button>
						<Button type='submit' className='gap-2'>
							<Save className='h-4 w-4' /> Saqlash
						</Button>
					</SheetFooter>
				</form>
			</SheetContent>
		</Sheet>
	)
}
