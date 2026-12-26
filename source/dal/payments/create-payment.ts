import log4js from 'log4js';
import db from '../db';
import { Payment, User } from '../../shared';
import done from '../done';

const log = log4js.getLogger('create-payment');

const sql = `
	insert into payments (date, sum, userId)
	values ($date, $sum, $userId)
`;

export async function createPayment(payment: Payment, user: User): Promise<void> {
	log.debug('Creating payment record with sum <%d> and user <%d>!', payment.sum, user.id);
	log.trace(payment);

	const { promise, resolve, reject } = Promise.withResolvers<void>();

	const params = {
		$date: payment.date,
		$sum: payment.sum,
		$userId: user.id,
	};

	db.run(sql, params, done(resolve, reject));

	return promise;
}
