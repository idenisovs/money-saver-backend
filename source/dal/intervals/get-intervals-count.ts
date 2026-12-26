const db = require('../db').default;

type IntervalCountRecord = {
	intervals: number;
};

const sql = `
	select count(id) as intervals
	from intervals
	where userId = $userId
`;

export async function getIntervalsCount(userId: number): Promise<number> {
	const { promise, resolve, reject } = Promise.withResolvers<number>();

	const params = {
		$userId: userId,
	};

	db.get(sql, params, done);

	return promise;

	function done(err: Error, result: IntervalCountRecord) {
		if (err) {
			return reject(err);
		}

		resolve(result.intervals);
	}
}
