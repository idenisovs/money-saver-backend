import { RunResult } from 'sqlite3';
import log4js from 'log4js';
import db from '../../db';
import { Interval, User } from '../../../shared';

const log = log4js.getLogger('create-interval');

const sql = `
	insert into intervals (start, end, sum, userId, latest)
	values ($start, $end, $sum, $userId, $latest)
`;

export default async function createInterval(interval: Interval, user: User): Promise<number> {
	const { promise, resolve, reject } = Promise.withResolvers<number>();

	log.debug('Inserting new interval!');

	const params = {
		$start: interval.start,
		$end: interval.end,
		$sum: interval.sum,
		$userId: user.id,
		$latest: 1,
	};

	log.trace(params);

	db.run(sql, params, done);

	return promise;

	function done(this: RunResult, err: Error) {
		if (err) {
			log.error(err);
			return reject(err);
		}

		log.debug('Interval inserted!');
		resolve(this.lastID);
	}
}
