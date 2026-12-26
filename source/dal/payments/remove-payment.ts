import { RunResult } from 'sqlite3';
import log4js from 'log4js';
import db from '../db';
import { Payment, User } from '../../shared';

const log = log4js.getLogger('delete-payment');

const sql = `
	delete from payments
	where
		id = $id
		and userId = $userId
`;

export async function removePayment(payment: Payment, user: User): Promise<number> {
	log.debug('Removing payment <%d> from user <%d>!', payment.id, user.id);

	const { promise, resolve, reject } = Promise.withResolvers<number>();

	const params = {
		$id: payment.id,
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
