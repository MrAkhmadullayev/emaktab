import { DashboardShell } from '@/components/dashboard/shell'

export const metadata = {
	title: 'Ota-onalar Paneli | eMaktab',
	description: "Farzandlar o'zlashtirishi va davomatini nazorat qilish",
}

export default function ParentLayout({ children }) {
	// Qobiqqa 'parent' rolini beramiz
	return <DashboardShell role='parent'>{children}</DashboardShell>
}
