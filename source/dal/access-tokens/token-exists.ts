import db from '../db';

const sql = `
	select 1
	from access_tokens
	where hash = $tokenHash
`;

export async function tokenExists(tokenHash: string): Promise<boolean> {
	const { promise, resolve, reject } = Promise.withResolvers<boolean>();

	const params = { $tokenHash: tokenHash };

	db.get(sql, params, done);

	return promise;

	function done(err: Error | null, row?: unknown) {
		if (err) {
			return reject(err);
		}

		resolve(row !== undefined);
	}
}
