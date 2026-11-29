import db from '../db';
import done from '../done';
import { Payment, User } from '../../shared';
import { PaymentRecord } from './payment-record';
import paymentMapper from './payment-mapper';

const sql = `
	select id, date, sum, createdAt
	from payments
	where
		id = $id
		and userId = $userId
`;

export function getById(paymentId: number, user: User): Promise<Payment> {
	return new Promise((resolve, reject) => {
		const params = {
			$id: paymentId,
			$userId: user.id,
		};

		db.get(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));
	});
}
