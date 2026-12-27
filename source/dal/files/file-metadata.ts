export interface FileMetadata {
	id: string;
	originalName: string | null;
	mimeType: string;
	size: number;
	checksum: string | null;
	createdAt: string;
}
