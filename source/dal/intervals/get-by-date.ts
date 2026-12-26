import db from '../db';
import done from '../done';
import { Interval, User } from '../../shared';
import IntervalRecord from './interval-record';
import intervalMapper from './interval-mapper';

const sql = `
	select id, start, end, sum, latest
	from intervals
	where
		strftime('%Y-%m-%d', start) <= $date
		and strftime('%Y-%m-%d', end) >= $date
		and userId = $userId
`;

type IntervalQuery = {
  date: string
};

export async function getByDate(interval: IntervalQuery, user: User): Promise<Interval> {
	const { promise, resolve, reject } = Promise.withResolvers<Interval>();

	const params = {
		$date: interval.date,
		$userId: user.id,
	};

	db.get(sql, params, done<IntervalRecord, Interval>(resolve, reject, intervalMapper));

	return promise;
}
