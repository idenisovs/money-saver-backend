import { RunResult } from 'sqlite3';
import db from '../db';
import { Interval, User } from '../../shared';

const sql = `
	delete from payments
	where
		date between $start and $end
		and userId = $userId
`;

export async function deleteByInterval(interval: Interval, user: User): Promise<number> {
	const { promise, resolve, reject } = Promise.withResolvers<number>();

	const params = {
		$start: interval.start,
		$end: interval.end,
		$userId: user.id,
	};

	db.run(sql, params, done);

	return promise;

	function done(this: RunResult, err: Error) {
		if (err) {
			return reject(err);
		}
		resolve(this.changes);
	}
}
