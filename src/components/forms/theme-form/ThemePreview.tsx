const PALETTE = {
	light: { outer: "bg-[#ecedef]", card: "bg-white", bar: "bg-[#ecedef]" },
	dark: { outer: "bg-slate-950", card: "bg-slate-800", bar: "bg-slate-400" },
};

export function ThemePreview({ variant }: { variant: "light" | "dark" }) {
	const c = PALETTE[variant];
	return (
		<div className={`space-y-2 rounded-sm ${c.outer} p-2`}>
			<div className={`space-y-2 rounded-md ${c.card} p-2 shadow-sm`}>
				<div className={`h-2 w-[80px] rounded-lg ${c.bar}`} />
				<div className={`h-2 w-[100px] rounded-lg ${c.bar}`} />
			</div>
			<div
				className={`flex items-center space-x-2 rounded-md ${c.card} p-2 shadow-sm`}
			>
				<div className={`size-4 rounded-full ${c.bar}`} />
				<div className={`h-2 w-[100px] rounded-lg ${c.bar}`} />
			</div>
			<div
				className={`flex items-center space-x-2 rounded-md ${c.card} p-2 shadow-sm`}
			>
				<div className={`size-4 rounded-full ${c.bar}`} />
				<div className={`h-2 w-[100px] rounded-lg ${c.bar}`} />
			</div>
		</div>
	);
}
