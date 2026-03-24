import { Footer } from '@/components/home/footer'
import { Hero } from '@/components/home/hero'
import { Navbar } from '@/components/home/navbar'

export default function Home() {
	return (
		<div className='flex min-h-screen flex-col bg-background'>
			<Navbar />
			<main className='flex-1 flex flex-col items-center justify-center'>
				<Hero />
			</main>
			<Footer />
		</div>
	)
}
