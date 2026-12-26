import log4js from 'log4js';
import db from '../db';
import { User } from '../../shared';
import done from '../done';

const log = log4js.getLogger('get-user-by-name');

const sql = `
	select id, login, password, email, timezone, language
	from users
	where login = $username
`;

export function getUserByName(username: string): Promise<User | undefined> {
	log.debug('Requesting user %s...', username);

	const { promise, resolve, reject } = Promise.withResolvers<User | undefined>();

	const params = { $username: username };

	db.get(sql, params, done<User>(resolve, reject));

	return promise;
}
