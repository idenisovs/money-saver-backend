import log4js from 'log4js';
import db from '../db';
import { Properties, User } from '../../shared';
import done from '../done';

const log = log4js.getLogger('properties');

const sql = `
	update users
	set
		password = $hash,
		email = $email,
		timezone = $timezone,
		language = $language
	where id = $id
`;

export async function saveProperties(properties: Properties, user: User): Promise<void> {
	const { promise, resolve, reject } = Promise.withResolvers<void>();

	const params = {
		$id: user.id,
		$hash: properties.password.hash,
		$email: properties.email,
		$timezone: properties.timezone,
		$language: properties.language,
	};

	log.trace(params);

	db.run(sql, params, done<void>(resolve, reject));

	return promise;
}
