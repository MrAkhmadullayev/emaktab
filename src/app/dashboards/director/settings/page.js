import { DirectorSettingsList } from '@/components/roles/director/settings/DirectorSettingsList'
import { CreateSettingPage } from '@/components/roles/director/settings/actions/CreateSettingPage'
import { EditSettingPage } from '@/components/roles/director/settings/actions/EditSettingPage'
import { ViewSettingPage } from '@/components/roles/director/settings/actions/ViewSettingPage'
import { redirect } from 'next/navigation'

export default async function DirectorSettingsRoute({ searchParams }) {
	const resolvedParams = await searchParams
	const { tab, create, edit, view } = resolvedParams

	// Default holatda "Fanlar" (subjects) tabini ochamiz
	if (!tab && !create && !edit && !view) {
		redirect('/dashboards/director/settings?tab=subjects')
	}

	// To'liq sahifali harakatlar
	if (create === 'true') return <CreateSettingPage tab={tab} />
	if (edit) return <EditSettingPage id={edit} tab={tab} />
	if (view) return <ViewSettingPage id={view} tab={tab} />

	// Asosiy ro'yxat
	return <DirectorSettingsList tab={tab} />
}
