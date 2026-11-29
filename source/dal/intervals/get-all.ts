import db from '../db';
import { Interval, User } from '../../shared';
import done from '../done';
import intervalMapper from './interval-mapper';
import IntervalRecord from './interval-record';

const sql = `
	select id, start, end, sum, latest
	from intervals
	where userId = $userId
	order by start desc
`;

export function getAll(user: User): Promise<Interval[]> {
	const { promise, resolve, reject } = Promise.withResolvers<Interval[]>();

	const params = {
		$userId: user.id,
	};

	db.all(sql, params, done<IntervalRecord, Interval>(resolve, reject, intervalMapper));

	return promise;
}
