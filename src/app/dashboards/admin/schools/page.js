import { SchoolsList } from '@/components/roles/admin/schools/SchoolsList'

export default async function SchoolsRoutePage({ params }) {
	const resolvedParams = await params

	// Agar boshqa rollar uchun o'zining jadvali kerak bo'lsa, shu yerda Switch/If qilasiz.
	// if (resolvedParams.role === 'director') return <DirectorSchoolsList />

	return <SchoolsList />
}
