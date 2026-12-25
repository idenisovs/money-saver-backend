import { randomUUIDv7 } from 'node:crypto';
import { User } from '../../shared';
import db from '../db';
import AccessTokenRecord from './access-token-record';

const sql = `
	insert into access_tokens (id, name, hash, userId, createdAt)
	values ($id, $name, $hash, $userId, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
`;

export function create(accessToken: Pick<AccessTokenRecord, 'name' | 'hash'>, user: User): Promise<string> {
	return new Promise((resolve, reject) => {
		const params = {
			$id: randomUUIDv7(),
			$name: accessToken.name,
			$hash: accessToken.hash,
			$userId: user.id,
		};

		db.run(sql, params, function onInsert(err: Error | null) {
			if (err) {
				return reject(err);
			}

			resolve(params.$id);
		});
	});
}
