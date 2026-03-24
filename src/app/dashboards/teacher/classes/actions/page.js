import { ViewClassPage } from '@/components/roles/teacher/classes/actions/ViewClassPage'
import { redirect } from 'next/navigation'

export default async function TeacherClassesActionRoute({ searchParams }) {
	const resolvedParams = await searchParams

	const { view, tab } = resolvedParams

	// Agar ko'rish (view) so'ralgan bo'lsa, To'liq sahifani ochamiz
	if (view) {
		// Default holatda "O'quvchilar" (students) tabini ko'rsatamiz
		return <ViewClassPage id={view} currentTab={tab || 'students'} />
	}

	// Noto'g'ri URL kiritilsa, orqaga qaytaramiz
	redirect('/dashboards/teacher/classes')
}
