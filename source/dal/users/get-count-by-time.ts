import db from '../db';
import done from '../done';

type UserCount = { count: number };

const sql = `
	select count(id) as count
	from users
	where last >= $last31dayDate
`;

export default async function getUsersCountByTime(last31dayDate: Date): Promise<UserCount> {
	const params = {
		$last31dayDate: last31dayDate.toISOString(),
	};

	const { promise, resolve, reject } = Promise.withResolvers<UserCount>();

	db.get(sql, params, done<UserCount>(resolve, reject));

	return promise;
}
