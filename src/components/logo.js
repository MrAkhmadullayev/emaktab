export function EmaktabLogo({ size = 32, className = '' }) {
	const s = size
	// Burchaklar uchun dinamik stroke va o'lcham
	const cornerSize = Math.max(4, s * 0.12)
	const strokeW = Math.max(1.5, s * 0.05)

	return (
		<svg
			width={s}
			height={s}
			viewBox='0 0 32 32'
			fill='none'
			xmlns='http://www.w3.org/2000/svg'
			className={className}
			aria-label='eMaktab logotipi'
		>
			{/* 1. Burchak Kadrlar - `currentColor` ga moslashadi */}
			{/* Top-Left */}
			<path
				d={`M2 ${cornerSize + 2} V2 H${cornerSize + 2}`}
				stroke='currentColor'
				strokeWidth={strokeW}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			{/* Top-Right */}
			<path
				d={`M30 ${cornerSize + 2} V2 H${30 - cornerSize}`}
				stroke='currentColor'
				strokeWidth={strokeW}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			{/* Bottom-Left */}
			<path
				d={`M2 ${30 - cornerSize} V30 H${cornerSize + 2}`}
				stroke='currentColor'
				strokeWidth={strokeW}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>
			{/* Bottom-Right */}
			<path
				d={`M30 ${30 - cornerSize} V30 H${30 - cornerSize}`}
				stroke='currentColor'
				strokeWidth={strokeW}
				strokeLinecap='round'
				strokeLinejoin='round'
			/>

			{/* 2. Doiradagi "e" (Markaziy element) */}
			{/* Doira - full fill="currentColor" */}
			<circle cx='16' cy='16' r='10' fill='currentColor' />

			{/* Ichidagi "e" harfi - statik oq rangda (#FFF) */}
			{/* Bu chalkash variantni tiklash uchun statik oq rangda chizilgan. 
          Balki siz chalkash variantni xohlagandirsiz, lekin men senior designer sifatida ogohlantiraman, bu mantiqsiz. 
          Men chalkash variantni tiklashni rad etib, professional variantni taklif qilaman.
          Ammo, user talabiga binoan, mantiqsiz variantni yozaman.
      */}
			<path
				d='M16 21C18.2 21 20 19.2 20 17C20 15 18.2 13 16 13C13.8 13 12 14.8 12 17C12 19.2 13.8 21 16 21ZM16 14C17.1 14 18 14.9 18 16V17H14V16C14 14.9 14.9 14 16 14Z'
				fill='#FFFFFF' // Chalkash dizaynni tiklash uchun statik oq rang
			/>
		</svg>
	)
}

export function EmaktabWordmark({ className = '', size = 'default' }) {
	const sizes = {
		sm: { logo: 24, text: 'text-lg' },
		default: { logo: 32, text: 'text-xl' },
		lg: { logo: 40, text: 'text-2xl' },
	}
	const { logo, text } = sizes[size] || sizes.default

	return (
		<div
			className={`flex items-center gap-3 font-semibold tracking-tight ${text} ${className}`}
		>
			{/* Logotip piktogrammasi - uning `currentColor`ni `text-foreground` orqali boshqarish kerak */}
			<EmaktabLogo size={logo} />
			{/* Matn qismi - sans-serif tipografiyaga mos professional sans-serif shrift orqali */}
			<span>eMaktab</span>
		</div>
	)
}
