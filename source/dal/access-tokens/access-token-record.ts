export default interface AccessTokenRecord {
	id: number;
	name: string;
	hash: string;
	createdAt: string;
	lastAccessedAt: string | null;
}
