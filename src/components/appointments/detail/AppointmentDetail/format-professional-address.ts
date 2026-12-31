import type { ProfessionalAddress } from "@/lib/schemas/appointment/professional-address.schema";

/** Turns the address fields into display lines, skipping the empty ones. */
export function formatProfessionalAddress(
	address: ProfessionalAddress,
): string[] {
	const street = [address.address, address.streetNumber]
		.filter(Boolean)
		.join(", ");
	const cityState = [address.city, address.state].filter(Boolean).join(" - ");
	const zip = address.zipCode ? `CEP ${address.zipCode}` : "";
	return [
		street,
		address.complement,
		address.neighborhood,
		cityState,
		zip,
	].filter((line): line is string => Boolean(line));
}
