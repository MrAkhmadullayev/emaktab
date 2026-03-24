import { DashboardShell } from '@/components/dashboard/shell'

export const metadata = {
	title: "O'qituvchi Paneli | eMaktab",
	description: "O'qituvchilar uchun shaxsiy kabinet va elektron jurnal",
}

export default function TeacherLayout({ children }) {
	// Qobiqqa 'teacher' rolini beramiz
	return <DashboardShell role='teacher'>{children}</DashboardShell>
}
