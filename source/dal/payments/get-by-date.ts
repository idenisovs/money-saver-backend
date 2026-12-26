import { Payment, User } from '../../shared';
import db from '../db';
import done from '../done';
import { PaymentRecord } from './payment-record';
import paymentMapper from './payment-mapper';

const sql = `
	select id, date, sum, createdAt
	from payments
	where
		date = $date
		and userId = $userId
	order by date, createdAt
`;

export async function getByDate(date: string, user: User): Promise<Payment[]> {
	const { promise, resolve, reject } = Promise.withResolvers<Payment[]>();

	const params = {
		$date: date,
		$userId: user.id,
	};

	db.all(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));

	return promise;
}
