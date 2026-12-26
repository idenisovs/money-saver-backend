import db from '../db';
import { User } from '../../shared';
import done from '../done';

const sql = `
	select id, login, password, email, timezone, language
	from users
	where id = $id
`;

export function getById(userId: number): Promise<User> {
	const { promise, resolve, reject } = Promise.withResolvers<User>();

	const params = {
		$id: userId,
	};

	db.get(sql, params, done<User>(resolve, reject));

	return promise;
}
