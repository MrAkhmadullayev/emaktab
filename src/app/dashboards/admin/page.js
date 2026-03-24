export default function AdminDashboardPage() {
	return (
		<div className='space-y-6'>
			<div>
				<h1 className='text-3xl font-bold tracking-tight'>
					Xush kelibsiz, Admin!
				</h1>
				<p className='text-muted-foreground'>
					Tizimdagi barcha maktablar va foydalanuvchilarni to'liq boshqarish
					paneli.
				</p>
			</div>

			{/* Statistika Widgetlari */}
			<div className='grid gap-4 md:grid-cols-2 lg:grid-cols-4'>
				<div className='rounded-xl border bg-card p-6 shadow-sm'>
					<h3 className='text-sm font-medium text-muted-foreground'>
						Jami Maktablar
					</h3>
					<p className='mt-2 text-3xl font-bold text-primary'>124</p>
				</div>
				<div className='rounded-xl border bg-card p-6 shadow-sm'>
					<h3 className='text-sm font-medium text-muted-foreground'>
						Tizimdagi O'quvchilar
					</h3>
					<p className='mt-2 text-3xl font-bold text-primary'>85,430</p>
				</div>
				<div className='rounded-xl border bg-card p-6 shadow-sm'>
					<h3 className='text-sm font-medium text-muted-foreground'>
						O'qituvchilar
					</h3>
					<p className='mt-2 text-3xl font-bold text-primary'>4,120</p>
				</div>
				<div className='rounded-xl border bg-card p-6 shadow-sm'>
					<h3 className='text-sm font-medium text-muted-foreground'>
						Tizim holati
					</h3>
					<p className='mt-2 text-3xl font-bold text-emerald-500'>100% Faol</p>
				</div>
			</div>
		</div>
	)
}
