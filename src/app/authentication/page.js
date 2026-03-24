'use client'

import { Footer } from '@/components/home/footer'
import { Navbar } from '@/components/home/navbar'
import { Button } from '@/components/ui/button'
import {
	InputOTP,
	InputOTPGroup,
	InputOTPSeparator,
	InputOTPSlot,
} from '@/components/ui/input-otp'
import { useAuth } from '@/context/AuthContext'
import { users } from '@/datas/users'
import { motion } from 'framer-motion'
import { Bot, Loader2, ShieldCheck } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function AuthenticationPage() {
	const { login } = useAuth()
	const router = useRouter()
	const [code, setCode] = useState('')
	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState('')

	// Kod 6 xonaga yetganda avtomatik tekshirish mexanizmi
	useEffect(() => {
		if (code.length === 6) {
			verifyCode(code)
		}
	}, [code])

	const verifyCode = async otpCode => {
		setIsLoading(true)
		setError('')

		// Haqiqiy loyihada bu yerda Backend API chaqiriladi (masalan: axios.post('/api/auth/verify'))
		// Biz hozircha mock data orqali sun'iy kechikish (UX uchun) bilan tekshiramiz
		await new Promise(resolve => setTimeout(resolve, 800))

		const user = users.find(u => u.code === otpCode)

		if (user) {
			// Muvaffaqiyatli kirish: Roliga qarab yo'naltirish
			// Shuningdek, haqiqiy loyihada bu yerda token (JWT) localStorage yoki Cookie'ga saqlanadi
			login(user)
		} else {
			setIsLoading(false)
			setError(
				"Kiritilgan kod xato yoki eskirgan. Iltimos, qayta urinib ko'ring.",
			)
			setCode('') // Xato bo'lsa inputni tozalab yuboramiz
		}
	}

	return (
		<div className='flex min-h-[100dvh] flex-col bg-muted/30'>
			<Navbar />

			<main className='flex flex-1 flex-col items-center justify-center p-4'>
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.4 }}
					className='w-full max-w-md space-y-8 rounded-2xl border bg-card p-6 shadow-sm sm:p-10'
				>
					{/* Header qismi */}
					<div className='flex flex-col items-center space-y-3 text-center'>
						<div className='flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary'>
							<ShieldCheck className='h-6 w-6' />
						</div>
						<h1 className='text-2xl font-bold tracking-tight'>
							Tizimga kirish
						</h1>
						<p className='text-sm text-muted-foreground'>
							Tasdiqlash kodini olish uchun Telegram botimizga kiring va
							ro'yxatdan o'ting.
						</p>
					</div>

					{/* Telegram Bot Link */}
					<a
						href='https://t.me/emaktabbot'
						target='_blank'
						rel='noopener noreferrer'
						className='flex items-center justify-center gap-2 rounded-xl bg-[#0088cc]/10 p-4 text-[#0088cc] transition-colors hover:bg-[#0088cc]/20'
					>
						<Bot className='h-5 w-5' />
						<span className='font-medium'>@emaktabbot ga o'tish</span>
					</a>

					{/* OTP Input qismi */}
					<div className='flex flex-col items-center space-y-4'>
						<InputOTP
							maxLength={6}
							value={code}
							onChange={value => setCode(value)}
							disabled={isLoading}
						>
							<InputOTPGroup>
								<InputOTPSlot index={0} />
								<InputOTPSlot index={1} />
								<InputOTPSlot index={2} />
							</InputOTPGroup>
							<InputOTPSeparator />
							<InputOTPGroup>
								<InputOTPSlot index={3} />
								<InputOTPSlot index={4} />
								<InputOTPSlot index={5} />
							</InputOTPGroup>
						</InputOTP>

						{/* Xatolik xabari */}
						{error && (
							<motion.p
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								className='text-sm font-medium text-destructive text-center'
							>
								{error}
							</motion.p>
						)}
					</div>

					{/* Manual Submit tugmasi (kutish rejimida spinner bilan) */}
					<Button
						className='w-full h-11'
						disabled={code.length !== 6 || isLoading}
						onClick={() => verifyCode(code)}
					>
						{isLoading ? (
							<>
								<Loader2 className='mr-2 h-4 w-4 animate-spin' />
								Tekshirilmoqda...
							</>
						) : (
							'Tasdiqlash'
						)}
					</Button>
				</motion.div>
			</main>

			<Footer />
		</div>
	)
}
