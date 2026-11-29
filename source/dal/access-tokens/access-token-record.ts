export default interface AccessTokenRecord {
	id: number;
	name: string;
	token: string;
	userId: number;
	createdAt: string;
	lastAccessedAt: string | null;
}
