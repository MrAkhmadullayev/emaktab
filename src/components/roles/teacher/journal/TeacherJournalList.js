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
import { ArrowRight, BookOpen, Edit3, Users } from 'lucide-react'
import { useRouter } from 'next/navigation'

// Demo Ma'lumotlar: O'qituvchi dars beradigan sinflar
const myClasses = [
	{ id: '11-A', subject: 'Matematika', studentsCount: 28, room: '12-xona' },
	{ id: '11-B', subject: 'Matematika', studentsCount: 30, room: '12-xona' },
	{ id: '9-A', subject: 'Geometriya', studentsCount: 25, room: '14-xona' },
]

export function TeacherJournalList() {
	const router = useRouter()

	return (
		<div className='flex flex-col gap-6 max-w-6xl mx-auto w-full pb-10'>
			<Breadcrumb>
				<BreadcrumbList>
					<BreadcrumbItem>
						<BreadcrumbLink href='/dashboards/teacher'>
							Bosh sahifa
						</BreadcrumbLink>
					</BreadcrumbItem>
					<BreadcrumbSeparator />
					<BreadcrumbItem>
						<BreadcrumbPage>Elektron jurnal</BreadcrumbPage>
					</BreadcrumbItem>
				</BreadcrumbList>
			</Breadcrumb>

			<div className='flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6'>
				<div>
					<h2 className='text-3xl font-bold tracking-tight'>Elektron Jurnal</h2>
					<p className='text-muted-foreground mt-1'>
						Dars beradigan sinflaringiz jurnali, davomat va baholash.
					</p>
				</div>
			</div>

			<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
				{myClasses.map((cls, idx) => (
					<Card
						key={idx}
						className='shadow-sm border-border/50 hover:border-primary/50 transition-colors group cursor-pointer'
						onClick={() =>
							router.push(
								`/dashboards/teacher/journal/actions?classId=${cls.id}&subject=${cls.subject}`,
							)
						}
					>
						<CardHeader className='bg-primary/5 border-b pb-4'>
							<CardTitle className='flex items-center justify-between text-2xl font-bold text-primary'>
								<span className='flex items-center gap-2'>
									<BookOpen className='h-6 w-6' /> {cls.id}
								</span>
								<Badge
									variant='outline'
									className='text-sm bg-background border-primary/20'
								>
									{cls.subject}
								</Badge>
							</CardTitle>
						</CardHeader>
						<CardContent className='pt-6 space-y-4'>
							<div className='flex items-center justify-between text-sm border-b pb-4'>
								<span className='text-muted-foreground flex items-center gap-2'>
									<Users className='h-4 w-4' /> O'quvchilar:
								</span>
								<span className='font-semibold'>{cls.studentsCount} nafar</span>
							</div>
							<Button className='w-full gap-2 shadow-sm group-hover:bg-primary/90'>
								<Edit3 className='h-4 w-4' /> Jurnalni ochish{' '}
								<ArrowRight className='h-4 w-4 ml-auto' />
							</Button>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	)
}
