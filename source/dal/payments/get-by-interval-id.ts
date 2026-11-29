import db from '../db';
import done from '../done';
import { Payment, User } from '../../shared';
import { PaymentRecord } from './payment-record';
import paymentMapper from './payment-mapper';

const sql = `
	select date, sum(p.sum) as sum
	from intervals i
	left outer join payments p on p.date > i.start and p.date < i.end
	where
		i.id = $id
		and p.userId = $userId
	group by date
`;

export function getByIntervalId(intervalId: number, user: User): Promise<Payment[]> {
	return new Promise((resolve, reject) => {
		const params = {
			$id: intervalId,
			$userId: user.id,
		};

		db.all(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));
	});
}
