import log4js from 'log4js';
import db from '../db';
import { Interval, User } from '../../shared';
import IntervalRecord from './interval-record';
import intervalMapper from './interval-mapper';
import done from '../done';

const log = log4js.getLogger('intervals');

const sql = `
	select id, start, end, sum, latest
	from intervals
	where userId = $userId
	order by start desc limit 1
`;

export async function getLatestInterval(user: User): Promise<Interval> {
	const { promise, resolve, reject } = Promise.withResolvers<Interval>();

	log.debug('Retrieving latest interval from database!');

	const params = {
		$userId: user.id,
	};

	db.get(sql, params, done<IntervalRecord, Interval>(resolve, reject, intervalMapper));

	return promise;
}
