export function HeroBackground() {
	return (
		<>
			{/* Decorative gradient blobs */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.07]"
				style={{
					background:
						"radial-gradient(circle at center, var(--brand-blue), var(--brand-navy))",
				}}
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute right-0 top-1/4 h-[300px] w-[300px] translate-x-1/2 rounded-full opacity-[0.05]"
				style={{
					background:
						"radial-gradient(circle at center, var(--brand-teal), transparent)",
				}}
			/>
		</>
	);
}
