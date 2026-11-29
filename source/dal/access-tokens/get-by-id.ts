import { User } from '../../shared';
import db from '../db';
import done from '../done';
import AccessTokenRecord from './access-token-record';

const sql = `
	select id, name, token, userId, createdAt, lastAccessedAt
	from access_tokens
	where id = $id and userId = $userId
`;

export function getById(id: number, user: User): Promise<AccessTokenRecord | undefined> {
	return new Promise((resolve, reject) => {
		const params = {
			$id: id,
			$userId: user.id,
		};

		db.get(sql, params, done<AccessTokenRecord>(resolve, reject));
	});
}
