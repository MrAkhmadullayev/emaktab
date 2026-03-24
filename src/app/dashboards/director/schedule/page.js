import { DirectorScheduleList } from '@/components/roles/director/schedule/DirectorScheduleList'
import { CreateSchedulePage } from '@/components/roles/director/schedule/actions/CreateSchedulePage'
import { EditSchedulePage } from '@/components/roles/director/schedule/actions/EditSchedulePage'
import { ViewSchedulePage } from '@/components/roles/director/schedule/actions/ViewSchedulePage'
import { redirect } from 'next/navigation'

export default async function DirectorScheduleRoute({ searchParams }) {
	const resolvedParams = await searchParams

	const { classId, create, edit, view } = resolvedParams

	// Agar sinf tanlanmagan bo'lsa, default 1-A ni ochamiz
	if (!classId && !create && !edit && !view) {
		redirect('/dashboards/director/schedule?classId=1-A')
	}

	// To'liq sahifali harakatlar
	if (create === 'true') return <CreateSchedulePage classId={classId} />
	if (edit) return <EditSchedulePage dayId={edit} classId={classId} />
	if (view) return <ViewSchedulePage dayId={view} classId={classId} />

	// Hech qanday action bo'lmasa, asosiy jadval ro'yxati
	return <DirectorScheduleList classId={classId} />
}
