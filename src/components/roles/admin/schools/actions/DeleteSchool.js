'use client'

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { AlertCircle } from 'lucide-react'

export function DeleteSchool({ isOpen, onClose, school, onConfirm }) {
	if (!school) return null

	return (
		<AlertDialog open={isOpen} onOpenChange={onClose}>
			<AlertDialogContent className='sm:max-w-md'>
				<AlertDialogHeader>
					<AlertDialogTitle className='flex items-center gap-2 text-destructive text-xl'>
						<AlertCircle className='h-6 w-6' />
						Tasdiqlang
					</AlertDialogTitle>
					<AlertDialogDescription className='text-base mt-2 leading-relaxed'>
						Haqiqatan ham{' '}
						<strong className='text-foreground'>{school.name}</strong>{' '}
						muassasasini tizimdan butunlay o'chirib tashlamoqchimisiz? <br />
						<br />
						Ushbu amalni ortga qaytarib bo'lmaydi va ushbu maktabga bog'langan
						barcha o'qituvchi va o'quvchilar ma'lumotlariga ta'sir qilishi
						mumkin.
					</AlertDialogDescription>
				</AlertDialogHeader>
				<AlertDialogFooter className='mt-4'>
					<AlertDialogCancel onClick={onClose} className='px-6'>
						Bekor qilish
					</AlertDialogCancel>
					<AlertDialogAction
						onClick={() => {
							onConfirm(school.id)
							onClose()
						}}
						className='px-6 bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm'
					>
						Ha, o'chirilsin
					</AlertDialogAction>
				</AlertDialogFooter>
			</AlertDialogContent>
		</AlertDialog>
	)
}
