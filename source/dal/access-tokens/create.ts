import { RunResult } from 'sqlite3';
import { User } from '../../shared';
import db from '../db';
import AccessTokenRecord from './access-token-record';

const sql = `
	insert into access_tokens (name, hash, userId)
	values ($name, $hash, $userId)
`;

export function create(accessToken: Pick<AccessTokenRecord, 'name' | 'hash'>, user: User): Promise<number> {
	return new Promise((resolve, reject) => {
		const params = {
			$name: accessToken.name,
			$hash: accessToken.hash,
			$userId: user.id,
		};

		db.run(sql, params, function (this: RunResult, err: Error | null) {
			if (err) {
				return reject(err);
			}

			resolve(this.lastID);
		});
	});
}
