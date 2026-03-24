import { SettingsList } from '@/components/roles/admin/settings/SettingsList'
import { CreateSettingPage } from '@/components/roles/admin/settings/actions/CreateSettingPage'
import { EditSettingPage } from '@/components/roles/admin/settings/actions/EditSettingPage'
import { ViewSettingPage } from '@/components/roles/admin/settings/actions/ViewSettingPage'
import { redirect } from 'next/navigation'

export default async function SettingsActionRoute({ searchParams }) {
	const resolvedParams = await searchParams

	const { action, role, school, tab, create, edit, view } = resolvedParams

	if (action !== 'settings' || !school) redirect('/dashboards/admin/settings')

	// Default tab sifatida 'subjects' (Fanlar) ni ochamiz
	if (!tab && !create && !edit && !view) {
		redirect(
			`/dashboards/admin/settings/actions?action=settings&role=${role}&school=${school}&tab=subjects`,
		)
	}

	// To'liq sahifali (Full Page) harakatlar
	if (create === 'true')
		return <CreateSettingPage role={role} schoolId={school} tab={tab} />
	if (edit)
		return <EditSettingPage id={edit} role={role} schoolId={school} tab={tab} />
	if (view)
		return <ViewSettingPage id={view} role={role} schoolId={school} tab={tab} />

	// Hech qanday action bo'lmasa, Asosiy sozlamalar (Jadvallar) oynasi
	return <SettingsList role={role} schoolId={school} tab={tab} />
}
