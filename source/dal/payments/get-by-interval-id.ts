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

export async function getByIntervalId(intervalId: number, user: User): Promise<Payment[]> {
	const { promise, resolve, reject } = Promise.withResolvers<Payment[]>();

	const params = {
		$id: intervalId,
		$userId: user.id,
	};

	db.all(sql, params, done<PaymentRecord, Payment>(resolve, reject, paymentMapper));

	return promise;
}
