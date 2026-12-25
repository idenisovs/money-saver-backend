export default interface AccessTokenRecord {
	id: string;
	name: string;
	hash: string;
	createdAt: string;
	lastAccessedAt: string | null;
}
