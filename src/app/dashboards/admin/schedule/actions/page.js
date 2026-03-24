import { ScheduleList } from '@/components/roles/admin/schedule/ScheduleList'
import { CreateSchedulePage } from '@/components/roles/admin/schedule/actions/CreateSchedulePage'
import { EditSchedulePage } from '@/components/roles/admin/schedule/actions/EditSchedulePage'
import { ViewSchedulePage } from '@/components/roles/admin/schedule/actions/ViewSchedulePage'
import { redirect } from 'next/navigation'

export default async function ScheduleActionRoute({ searchParams }) {
	const resolvedParams = await searchParams

	const { action, role, school, classId, create, edit, view } = resolvedParams

	if (action !== 'schedule' || !school) redirect('/dashboards/admin/schedule')
	if (!classId && !create && !edit && !view) {
		redirect(
			`/dashboards/admin/schedule/actions?action=schedule&role=${role}&school=${school}&classId=1-A`,
		)
	}

	// To'liq sahifali harakatlar (Actions)
	if (create === 'true')
		return (
			<CreateSchedulePage role={role} schoolId={school} classId={classId} />
		)
	if (edit)
		return (
			<EditSchedulePage
				dayId={edit}
				role={role}
				schoolId={school}
				classId={classId}
			/>
		)
	if (view)
		return (
			<ViewSchedulePage
				dayId={view}
				role={role}
				schoolId={school}
				classId={classId}
			/>
		)

	// Asosiy jadval (Hech qanday action bo'lmasa)
	return <ScheduleList role={role} schoolId={school} classId={classId} />
}
