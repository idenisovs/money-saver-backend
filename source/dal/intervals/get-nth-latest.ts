import { Interval, User } from '../../shared';
import db from '../db';
import done from '../done';
import IntervalRecord from './interval-record';
import intervalMapper from './interval-mapper';

const sql = `
	select id, start, end, sum, latest
	from intervals
	where userId = $userId
	order by start desc limit $limit
`;

export async function getNthLatest(limit: number, user: User): Promise<Interval> {
	const { promise, resolve, reject } = Promise.withResolvers<Interval>();

	const params = {
		$userId: user.id,
		$limit: limit,
	};

	db.all(sql, params, done<IntervalRecord, Interval>(resolve, reject, intervalMapper));

	return promise;
}
