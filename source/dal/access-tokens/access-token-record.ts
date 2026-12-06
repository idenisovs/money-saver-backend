export default interface AccessTokenRecord {
	id: number;
	name: string;
	hash: string;
	userId: number;
	createdAt: string;
	lastAccessedAt: string | null;
}
