import { DashboardShell } from '@/components/dashboard/shell'

export const metadata = {
	title: 'Direktor Paneli | eMaktab',
	description: 'Maktab direktori uchun boshqaruv paneli',
}

export default function DirectorLayout({ children }) {
	// Qobiqqa 'director' rolini beramiz, Sidebar avtomatik direktor menyusiga o'zgaradi
	return <DashboardShell role='director'>{children}</DashboardShell>
}
