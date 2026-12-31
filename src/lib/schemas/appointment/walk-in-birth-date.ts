/** A birth date typed as yyyy-mm-dd, which may be left empty, and that is a real day not in the future. */
export function isAcceptableBirthDate(value: string): boolean {
	if (value === "") return true;
	if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const [year, month, day] = value.split("-").map(Number);
	const date = new Date(year, month - 1, day);
	const isRealDay =
		date.getFullYear() === year &&
		date.getMonth() === month - 1 &&
		date.getDate() === day;
	return isRealDay && date.getTime() <= Date.now();
}
