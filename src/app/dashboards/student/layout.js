import { DashboardShell } from '@/components/dashboard/shell'

export const metadata = {
	title: "O'quvchi Kundaligi | eMaktab",
	description: "O'quvchilar uchun shaxsiy elektron kundalik va baholar",
}

export default function StudentLayout({ children }) {
	// Qobiqqa 'student' rolini beramiz, shunda u yuqoridagi menyularni o'qiydi
	return <DashboardShell role='student'>{children}</DashboardShell>
}
