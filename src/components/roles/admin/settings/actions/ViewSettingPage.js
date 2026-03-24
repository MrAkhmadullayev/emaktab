'use client'

import { Badge } from '@/components/ui/badge'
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
import { ArrowLeft, BookOpen, DoorOpen, Edit } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function ViewSettingPage({ id, role, schoolId, tab }) {
	const router = useRouter()
	const isSubject = tab === 'subjects'

	// Demo Data (Real loyihada ID ga qarab tortiladi)
	const itemData = isSubject
		? { name: 'Ona tili va adabiyoti', code: 'Ona tili', type: 'Gumanitar' }
		: { name: 'Kimyo laboratoriyasi', capacity: 15, type: 'Laboratoriya' }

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
						<BreadcrumbPage>{id}</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex items-center justify-between border-b pb-6'>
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
							{itemData.name}
						</h2>
						<div className='flex items-center gap-2 mt-2'>
							<Badge variant='secondary'>ID: {id}</Badge>
							<Badge className='bg-emerald-500/10 text-emerald-500'>Faol</Badge>
						</div>
					</div>
				</div>
				<Button
					onClick={() =>
						router.push(
							`/dashboards/admin/settings/actions?action=settings&role=${role}&school=${schoolId}&tab=${tab}&edit=${id}`,
						)
					}
					className='gap-2 shadow-sm'
				>
					<Edit className='h-4 w-4' /> Tahrirlash
				</Button>
			</div>

			<Card className='shadow-sm border-primary/10'>
				<CardHeader>
					<CardTitle className='flex items-center gap-2 text-lg'>
						{isSubject ? (
							<BookOpen className='h-5 w-5 text-primary' />
						) : (
							<DoorOpen className='h-5 w-5 text-primary' />
						)}
						Ma'lumotlar
					</CardTitle>
				</CardHeader>
				<CardContent className='grid sm:grid-cols-2 gap-6'>
					{isSubject ? (
						<>
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									Qisqartma nomi
								</span>
								<p className='font-medium text-lg mt-1'>{itemData.code}</p>
							</div>
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									Fan yo'nalishi
								</span>
								<p className='font-medium text-lg mt-1'>{itemData.type}</p>
							</div>
						</>
					) : (
						<>
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									Xona sig'imi
								</span>
								<p className='font-medium text-lg mt-1'>
									{itemData.capacity} nafar o'quvchi
								</p>
							</div>
							<div>
								<span className='text-sm font-medium text-muted-foreground'>
									Xona turi
								</span>
								<p className='font-medium text-lg mt-1'>{itemData.type}</p>
							</div>
						</>
					)}
				</CardContent>
			</Card>
		</div>
	)
}
