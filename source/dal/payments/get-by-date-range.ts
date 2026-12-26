import { Payment, User } from '../../shared';
import done from '../done';
import db from '../db';
import { PaymentRecord } from './payment-record';
import paymentMapper from './payment-mapper';

const sql = `
	select id, date, sum, createdAt
	from payments
	where
		date between $from and $till
		and userId = $userId
	order by date, createdAt
`;

type DataRange = {
	from: string,
	till: string
};

export async function getByDateRange(range: DataRange, user: User): Promise<Payment[]> {
	const { promise, resolve, reject } = Promise.withResolvers<Payment[]>();

	const params = {
		$from: range.from,
		$till: range.till,
		$userId: user.id,
	};

	db.all(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));

	return promise;
}
