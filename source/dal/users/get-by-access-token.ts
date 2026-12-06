import db from '../db';
import { User } from '../../shared';
import done from '../done';

const sql = `
	select u.id, u.login, u.email, u.timezone, u.language
	from users u
	join access_tokens a on a.userId = u.id
	where a.hash = $hash
`;

export function getByAccessToken(hash: string): Promise<User | undefined> {
	const { promise, resolve, reject } = Promise.withResolvers<User | undefined>();
	const params = { $hash: hash };

	db.get(sql, params, done<User>(resolve, reject));

	return promise;
}
