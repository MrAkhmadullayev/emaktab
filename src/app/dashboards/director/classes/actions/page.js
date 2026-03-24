import { CreateClassPage } from '@/components/roles/director/classes/actions/CreateClassPage'
import { EditClassPage } from '@/components/roles/director/classes/actions/EditClassPage'
import { ViewClassPage } from '@/components/roles/director/classes/actions/ViewClassPage'
import { redirect } from 'next/navigation'

export default async function DirectorClassesActionRoute({ searchParams }) {
	const resolvedParams = await searchParams

	const { create, edit, view, tab } = resolvedParams

	if (create === 'true') return <CreateClassPage />
	if (edit) return <EditClassPage id={edit} />

	// Ko'rish oynasida tablar bo'ladi (info, teachers, students, parents)
	if (view) return <ViewClassPage id={view} currentTab={tab || 'info'} />

	redirect('/dashboards/director/classes')
}
