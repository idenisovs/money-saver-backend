import log4js from 'log4js';
import db from '../db';
import done from '../done';
import { Expenses, Interval, User } from '../../shared';
import { ExpensesRecord } from './expenses-record';
import expensesMapper from './expenses-mapper';

const log = log4js.getLogger('expenses');

const sql = `
	select
		date(p.date) as date,
		sum(p.sum) as sum
	from payments p
	where
		p.date >= $from
		and p.date <= $till
		and userId = $userId
	group by date
`;

export async function getExpensesByIntervalDaily(interval: Interval, user: User): Promise<Expenses[]> {
	const { promise, resolve, reject } = Promise.withResolvers<Expenses[]>();

	log.debug('Retrieving expenses of user <%d> by interval <%d>!', user.id, interval.id);

	const params = {
		$from: interval.start,
		$till: interval.end,
		$userId: user.id,
	};

	db.all(sql, params, done<ExpensesRecord, Expenses>(resolve, reject, expensesMapper));

	return promise;
}
