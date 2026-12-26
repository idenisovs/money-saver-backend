import db from '../db';
import done from '../done';
import { Interval, User } from '../../shared';
import IntervalRecord from './interval-record';
import intervalMapper from './interval-mapper';

const sql = `
	select id, start, end, sum, latest
	from intervals
	where
		start <= $stamp
		and end >= $stamp
		and userId = $userId
`;

type IntervalQuery = {
  time: number
};

export async function getByTime(interval: IntervalQuery, user: User): Promise<Interval> {
	const { promise, resolve, reject } = Promise.withResolvers<Interval>();

	const params = {
		$stamp: interval.time,
		$userId: user.id,
	};

	db.get(sql, params, done<IntervalRecord, Interval>(resolve, reject, intervalMapper));

	return promise;
}
