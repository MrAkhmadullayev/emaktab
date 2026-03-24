import {
	Award,
	BookOpen,
	Briefcase,
	Calendar,
	Edit3,
	GraduationCap,
	Home,
	List,
	School,
	Settings,
	Users,
} from 'lucide-react'

export const sidebarData = {
	admin: [
		{
			title: 'Bosh sahifa',
			href: '/dashboards/admin',
			icon: Home,
		},
		{
			title: 'Maktablar',
			icon: School, // Ota menyu uchun maktab belgisi
			// subItems mavjud bo'lsa, bu dropdown menyu ekanligini bildiradi
			subItems: [
				{
					title: "Maktablar ro'yxati",
					href: '/dashboards/admin/schools',
					icon: List,
				},
				{
					title: 'Foydalanuvchilar',
					href: '/dashboards/admin/users',
					icon: Users,
				},
				{
					title: 'Dars jadvali',
					href: '/dashboards/admin/schedule',
					icon: Calendar,
				},
				{
					title: 'Maktab sozlamalari',
					href: '/dashboards/admin/settings',
					icon: Settings,
				},
			],
		},
		// Kelajakda boshqa menyular ham qo'shishingiz mumkin...
	],
	director: [
		{
			title: 'Bosh sahifa',
			href: '/dashboards/director',
			icon: Home,
		},
		{
			title: 'Foydalanuvchilar',
			icon: Users,
			subItems: [
				{
					title: 'Xodimlar',
					href: '/dashboards/director/users?actions=xodimlar',
					icon: Briefcase,
				},
				{
					title: "O'quvchilar",
					href: '/dashboards/director/users?actions=students',
					icon: GraduationCap,
				},
				{
					title: 'Ota-onalar',
					href: '/dashboards/director/users?actions=parents',
					icon: Users,
				},
			],
		},
		{
			title: 'Sinflar',
			href: '/dashboards/director/classes',
			icon: BookOpen,
		},
		{
			title: 'Dars jadvali',
			href: '/dashboards/director/schedule',
			icon: Calendar,
		},
		{
			title: 'Maktab sozlamalari',
			href: '/dashboards/director/settings',
			icon: Settings,
		},
	],
	teacher: [
		{ title: 'Bosh sahifa', href: '/dashboards/teacher', icon: Home },
		{
			title: 'Dars jadvali',
			href: '/dashboards/teacher/schedule',
			icon: Calendar,
		},
		{
			title: 'Mening sinflarim',
			href: '/dashboards/teacher/classes',
			icon: BookOpen,
		},
		{
			title: 'Jurnal va Baholash',
			href: '/dashboards/teacher/journal',
			icon: Edit3,
		},
	],
	student: [
		{ title: 'Bosh sahifa', href: '/dashboards/student', icon: Home },
		{
			title: 'Kundalik va Baholar',
			href: '/dashboards/student/grades',
			icon: Award,
		},
		{
			title: 'Dars jadvali',
			href: '/dashboards/student/schedule',
			icon: Calendar,
		},
		{
			title: 'Uy vazifalari',
			href: '/dashboards/student/homeworks',
			icon: Edit3,
		},
	],
	parent: [
		{ title: 'Bosh sahifa', href: '/dashboards/parent', icon: Home },
		{
			title: 'Farzandim baholari',
			href: '/dashboards/parent/grades',
			icon: Award,
		},
		{
			title: 'Dars jadvali',
			href: '/dashboards/parent/schedule',
			icon: Calendar,
		},
	],
}
