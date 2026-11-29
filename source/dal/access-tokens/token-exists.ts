import db from '../db';

const sql = `
	select 1
	from access_tokens
	where token = $tokenHash
`;

export function tokenExists(tokenHash: string): Promise<boolean> {
	return new Promise((resolve, reject) => {
		const params = { $tokenHash: tokenHash };

		db.get(sql, params, done);

		function done(err: Error | null, row?: unknown) {
			if (err) {
				return reject(err);
			}

			resolve(row !== undefined);
		}
	});
}
