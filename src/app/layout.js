import { ThemeProvider } from '@/components/theme-provider'
import { AuthProvider } from '@/context/AuthContext'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin'],
	display: 'swap',
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
	display: 'swap',
})

export const metadata = {
	title: {
		default: 'eMaktab',
		template: '%s | eMaktab',
	},
	description:
		"Ta'lim jarayonlarini raqamlashtiruvchi zamonaviy va xavfsiz platforma.",
	keywords: ['emaktab', "ta'lim", 'maktab', 'raqamlashtirish'],
}

export default function RootLayout({ children }) {
	return (
		<html
			lang='uz'
			suppressHydrationWarning
			className={`${geistSans.variable} ${geistMono.variable}`}
		>
			<body className='min-h-full bg-background text-foreground antialiased'>
				<ThemeProvider attribute='class' defaultTheme='system' enableSystem>
					<AuthProvider>{children}</AuthProvider>
				</ThemeProvider>
			</body>
		</html>
	)
}
