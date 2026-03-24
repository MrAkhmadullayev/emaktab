import { DirectorUsersList } from '@/components/roles/director/users/DirectorUsersList'
import { CreateUserPage } from '@/components/roles/director/users/actions/CreateUserPage'
import { EditUserPage } from '@/components/roles/director/users/actions/EditUserPage'
import { ViewUserPage } from '@/components/roles/director/users/actions/ViewUserPage'

export default async function DirectorUsersRoute({ searchParams }) {
	const resolvedParams = await searchParams

	// URL dan parametrlarni o'qiymiz
	const activeTab = resolvedParams.actions || 'xodimlar' // xodimlar, students, parents
	const { create, edit, view } = resolvedParams

	// Agar 'create', 'edit' yoki 'view' parametrlari bo'lsa, To'liq sahifalarni ochamiz
	if (create === 'true') return <CreateUserPage role={activeTab} />
	if (edit) return <EditUserPage id={edit} role={activeTab} />
	if (view) return <ViewUserPage id={view} role={activeTab} />

	// Hech qanday amal bo'lmasa, Asosiy Jadvallar ro'yxatini ochamiz
	return <DirectorUsersList activeTab={activeTab} />
}
