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

export function getByDateRange(range: DataRange, user: User): Promise<Payment[]> {
	return new Promise((resolve, reject) => {
		const params = {
			$from: range.from,
			$till: range.till,
			$userId: user.id,
		};

		db.all(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));
	});
}
