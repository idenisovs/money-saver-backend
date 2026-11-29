import { RunResult } from 'sqlite3';
import { User } from '../../shared';
import db from '../db';
import AccessTokenRecord from './access-token-record';

const sql = `
	insert into access_tokens (name, token, userId)
	values ($name, $token, $userId)
`;

export function create(accessToken: Pick<AccessTokenRecord, 'name' | 'token'>, user: User): Promise<number> {
	return new Promise((resolve, reject) => {
		const params = {
			$name: accessToken.name,
			$token: accessToken.token,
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
