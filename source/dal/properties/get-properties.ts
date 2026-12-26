import db from '../db';
import { Properties, User } from '../../shared';
import PropertiesRecord from './properties-record';

const sql = `
	select password, email, timezone, language
	from users
	where id = $userId
`;

export async function getProperties(user: User): Promise<Properties> {
	const { promise, resolve, reject } = Promise.withResolvers<Properties>();

	const params = {
		$userId: user.id,
	};

	db.get(sql, params, done);

	return promise;

	function done(err: Error, result: PropertiesRecord) {
		if (err) {
			return reject(err);
		}

		const properties: Properties = {
			password: {
				primary: '',
				confirm: '',
				hash: '',
				current: result.password,
			},
			timezone: result.timezone,
			email: result.email,
			language: result.language,
		};

		resolve(properties);
	}
}
