import { User } from '../../shared';
import done from '../done';

const db = require('../db').default;

// noinspection SqlSignature
const sql = `
	update users
	set last = strftime("%s") * 1000
	where id = $userId
`;

export function saveLoginTime(user: User): Promise<void> {
	const { promise, resolve, reject } = Promise.withResolvers<void>();

	const params = {
		$userId: user.id,
	};

	db.run(sql, params, done(resolve, reject));

	return promise;
}
