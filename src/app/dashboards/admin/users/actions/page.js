import { UsersList } from '@/components/roles/admin/users/UsersList'
import { CreateUserPage } from '@/components/roles/admin/users/actions/CreateUserPage'
import { EditUserPage } from '@/components/roles/admin/users/actions/EditUserPage'
import { ViewUserPage } from '@/components/roles/admin/users/actions/ViewUserPage'
import { redirect } from 'next/navigation'

export default async function UsersActionRoute({ searchParams }) {
	const resolvedParams = await searchParams

	const { action, role, school, create, edit, view } = resolvedParams

	if (action !== 'users' || !school) redirect('/dashboards/admin/users')
	if (!role)
		redirect(
			`/dashboards/admin/users/actions?action=users&role=teachers&school=${school}`,
		)

	// URL parametrlariga qarab to'liq sahifalarni chaqirish
	if (create === 'user') return <CreateUserPage role={role} schoolId={school} />
	if (edit) return <EditUserPage id={edit} role={role} schoolId={school} />
	if (view) return <ViewUserPage id={view} role={role} schoolId={school} />

	// Hech qanday action bo'lmasa, jadvallar ro'yxatini ochish
	return <UsersList role={role} schoolId={school} />
}
