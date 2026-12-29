/** @type {import('next').NextConfig} */
const nextConfig = {
	output: "standalone",
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "images.unsplash.com",
			},
		],
	},
	async redirects() {
		return [
			// Endereços que a API escreve nos e-mails.
			{
				source: "/reset-password",
				destination: "/auth/reset-password",
				permanent: false,
			},
			{
				source: "/planos",
				destination: "/pricing",
				permanent: false,
			},
			{
				source: "/dashboard/schedule",
				destination: "/settings/schedule",
				permanent: true,
			},
			{
				source: "/dashboard/services",
				destination: "/settings/services",
				permanent: true,
			},
			{
				source: "/settings/billing/clinic",
				destination: "/settings/billing",
				permanent: true,
			},
			// Paths the API writes into e-mails.
			{
				source: "/reset-password",
				destination: "/auth/reset-password",
				permanent: false,
			},
			{
				source: "/planos",
				destination: "/settings/billing",
				permanent: false,
			},
			{
				source: "/auth/completar-cadastro",
				destination: "/auth/complete-profile",
				permanent: true,
			},
		];
	},
};

export default nextConfig;
