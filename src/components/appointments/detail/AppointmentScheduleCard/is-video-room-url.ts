export function isVideoRoomUrl(link: string) {
	try {
		return new URL(link).hostname.endsWith(".daily.co");
	} catch {
		return false;
	}
}
