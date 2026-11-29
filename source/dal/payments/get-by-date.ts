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

export function getByDate(date: string, user: User): Promise<Payment[]> {
	return new Promise((resolve, reject) => {
		const params = {
			$date: date,
			$userId: user.id,
		};

		db.all(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));
	});
}
