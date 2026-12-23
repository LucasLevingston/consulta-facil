import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{
				userAgent: "*",
				allow: [
					"/",
					"/professionals",
					"/clinics",
					"/laboratories",
					"/pricing",
					"/trial",
					"/privacy-policy",
					"/terms-of-service",
				],
				disallow: ["/api/", "/admin/"],
			},
		],
		sitemap: "https://consulta-facil-next.vercel.app/sitemap.xml",
	};
}
