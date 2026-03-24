import { DashboardShell } from '@/components/dashboard/shell'

export const metadata = {
	title: 'Admin Panel | eMaktab',
}

export default function AdminLayout({ children }) {
	// Endi params ni kutish shart emas, chunki bu aniq Admin papkasi!
	return <DashboardShell role='admin'>{children}</DashboardShell>
}
