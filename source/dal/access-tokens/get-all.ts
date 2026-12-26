import { User } from '../../shared';
import db from '../db';
import done from '../done';
import AccessTokenRecord from './access-token-record';

const sql = `
	select id, name, substr(hash, 1, 8) || '...' as hash, createdAt, lastAccessedAt
	from access_tokens
	where userId = $userId
	order by name
`;

export async function getAll(user: User): Promise<AccessTokenRecord[]> {
	const { promise, resolve, reject } = Promise.withResolvers<AccessTokenRecord[]>();

	const params = {
		$userId: user.id,
	};

	db.all(sql, params, done<AccessTokenRecord[]>(resolve, reject));

	return promise;
}
