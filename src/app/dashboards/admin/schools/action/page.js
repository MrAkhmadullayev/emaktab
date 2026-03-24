import { CreateSchool } from '@/components/roles/admin/schools/actions/CreateSchool'
import { EditSchool } from '@/components/roles/admin/schools/actions/EditSchool'
import { ViewSchool } from '@/components/roles/admin/schools/actions/ViewSchool'
import { redirect } from 'next/navigation'

export default async function SchoolActionRoutePage({ searchParams }) {
	// Next.js 15+ da searchParams ni await qilish kerak
	const resolvedParams = await searchParams

	const action = resolvedParams.actions
	const id = resolvedParams.id

	// URL dagi 'actions' parametriga qarab kerakli komponentni chaqiramiz
	if (action === 'create') {
		return <CreateSchool />
	}

	if (action === 'edit' && id) {
		return <EditSchool id={id} />
	}

	if (action === 'view' && id) {
		return <ViewSchool id={id} />
	}

	// Agar notog'ri parametr kiritilsa, ro'yxatga qaytarib yuboramiz
	redirect('/dashboards/admin/schools')
}
