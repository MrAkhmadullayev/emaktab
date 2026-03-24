'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen } from 'lucide-react'
import Link from 'next/link'

const fadeUp = {
	hidden: { opacity: 0, y: 15 },
	show: { opacity: 1, y: 0 },
}

export function Hero() {
	return (
		<section className='relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-background px-4 py-32 text-center'>
			{/* Minimalist Grid Fon */}
			<div className='pointer-events-none absolute inset-0 opacity-[0.02] dark:opacity-[0.05]' />

			<motion.div
				className='relative z-10 flex w-full max-w-3xl flex-col items-center gap-6'
				initial='show'
				whileInView='show'
				viewport={{ once: true, amount: 0.1 }}
				transition={{ staggerChildren: 0.1 }}
			>
				<motion.div
					variants={fadeUp}
					className='rounded-full bg-muted px-4 py-1.5 text-sm font-medium text-muted-foreground flex items-center gap-2'
				>
					<BookOpen className='h-4 w-4' />
					<span>Yangi avlod ta'lim tizimi</span>
				</motion.div>

				<motion.h1
					variants={fadeUp}
					className='text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl'
				>
					Ta'limni <span className='text-primary'>raqamli kelajak</span> bilan
					bog'laymiz
				</motion.h1>

				<motion.p
					variants={fadeUp}
					className='max-w-2xl text-lg text-muted-foreground sm:text-xl'
				>
					eMaktab platformasi orqali maktab jarayonlarini oson boshqaring.
					O'qituvchilar, o'quvchilar va ota-onalar uchun yagona, xavfsiz va
					tezkor yechim.
				</motion.p>

				<motion.div
					variants={fadeUp}
					className='flex flex-col sm:flex-row gap-4 pt-4'
				>
					<Button asChild size='lg' className='h-12 px-8 text-base'>
						<Link href='/authentication'>
							Tizimga kirish
							<ArrowRight className='ml-2 h-4 w-4' />
						</Link>
					</Button>
					<Button
						asChild
						variant='outline'
						size='lg'
						className='h-12 px-8 text-base'
					>
						<Link href='/about'>Batafsil ma'lumot</Link>
					</Button>
				</motion.div>
			</motion.div>
		</section>
	)
}
