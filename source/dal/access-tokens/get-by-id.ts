import { User } from '../../shared';
import db from '../db';
import done from '../done';
import AccessTokenRecord from './access-token-record';

const sql = `
	select id, name, hash, createdAt, lastAccessedAt
	from access_tokens
	where id = $id and userId = $userId
`;

export async function getById(id: string, user: User): Promise<AccessTokenRecord | undefined> {
	const { promise, resolve, reject } = Promise.withResolvers<AccessTokenRecord | undefined>();

	const params = {
		$id: id,
		$userId: user.id,
	};

	db.get(sql, params, done<AccessTokenRecord>(resolve, reject));

	return promise;
}
