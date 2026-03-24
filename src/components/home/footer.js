export function Footer() {
	return (
		<footer className='border-t bg-background/50 backdrop-blur-sm'>
			<div className='container mx-auto max-w-7xl flex flex-col items-center justify-between gap-4 py-6 text-center md:h-16 md:flex-row md:py-0 px-4'>
				<p className='text-sm font-medium text-muted-foreground'>
					© {new Date().getFullYear()} eMaktab. Barcha huquqlar himoyalangan.
				</p>
				<p className='text-sm text-muted-foreground'>
					Xavfsizlik va tezkorlik kafolatlangan.
				</p>
			</div>
		</footer>
	)
}
