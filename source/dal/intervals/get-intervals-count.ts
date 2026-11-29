const db = require('../db').default;

const sql = `
	select count(id) as intervals
	from intervals
	where userId = $userId
`;

export function getIntervalsCount(userId: number): Promise<number> {
	return new Promise((resolve, reject) => {
		const params = {
			$userId: userId,
		};

		db.get(sql, params, (err: Error, result: { intervals: number }) => {
			if (err) {
				reject(err);
			} else {
				resolve(result.intervals);
			}
		});
	});
}
