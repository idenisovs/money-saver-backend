import { RunResult } from 'sqlite3';
import db from '../db';
import { Interval, User } from '../../shared';

const sql = `
	delete from payments
	where
		date between $start and $end
		and userId = $userId
`;

export function deleteByInterval(interval: Interval, user: User): Promise<number> {
	return new Promise((resolve, reject) => {
		const params = {
			$start: interval.start,
			$end: interval.end,
			$userId: user.id,
		};

		db.run(sql, params, done);

		function done(this: RunResult, err: Error) {
			if (err) {
				return reject(err);
			}
			resolve(this.changes);
		}
	});
}
