import log4js from 'log4js';
import type { VerifyFunction } from 'passport-http-bearer';

import { hashToken } from '../access-tokens/hash-token';
import dal from '../../dal';

const log = log4js.getLogger('auth');

export async function authBearer(token: string, done: Parameters<VerifyFunction>[1]): Promise<void> {
	try {
		log.debug('Looking for a user by the bearer token...');

		const hash = hashToken(token);

		log.debug('Calculated hash out of the token!');

		const user = await dal.users.getByHashedAccessToken(hash);

		if (!user) {
			log.warn('No users matched bearer token %s!', token);
			done(null, false);
			return;
		}

		log.debug('User authenticated with bearer token!');

		done(null, user);
	} catch (e) {
		log.error(e);
		done(e);
	}
}

