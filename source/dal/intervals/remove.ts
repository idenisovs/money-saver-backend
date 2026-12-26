import { RunResult } from 'sqlite3';
import db from '../db';
import { Interval, User } from '../../shared';

const sql = `
	delete from intervals
	where
		id = $id
		and userId = $userId
`;

export async function remove(interval: Interval, user: User): Promise<number> {
	const { promise, resolve, reject } = Promise.withResolvers<number>();

	const params = {
		$id: interval.id,
		$userId: user.id,
	};

	db.run(sql, params, done);

	return promise;

	function done(this: RunResult, err: Error) {
		if (err) {
			return reject(err);
		}

		resolve(this.changes > 0 ? this.lastID : -1);
	}
}
