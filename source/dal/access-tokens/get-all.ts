import { User } from '../../shared';
import db from '../db';
import done from '../done';
import AccessTokenRecord from './access-token-record';

const sql = `
	select id, name, token, userId, createdAt, lastAccessedAt
	from access_tokens
	where userId = $userId
	order by id
`;

export function getAll(user: User): Promise<AccessTokenRecord[]> {
	return new Promise((resolve, reject) => {
		const params = {
			$userId: user.id,
		};

		db.all(sql, params, done<AccessTokenRecord[]>(resolve, reject));
	});
}
