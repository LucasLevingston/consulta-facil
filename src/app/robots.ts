import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants/site";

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
		sitemap: `${SITE_URL}/sitemap.xml`,
	};
}
