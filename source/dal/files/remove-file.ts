import { User } from '../../shared';
import db from '../db';
import done from '../done';

const sql = 'delete from files where id = $id and userId = $userId';

export function removeFile(id: string, user: User): Promise<void> {
	const params = { $id: id, $userId: user.id };

	const { promise, resolve, reject } = Promise.withResolvers<void>();

	db.run(sql, params, done(resolve, reject));

	return promise;
}
