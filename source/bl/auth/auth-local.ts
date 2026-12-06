import log4js from 'log4js';
import type { VerifyFunction } from 'passport-local';

import dal from '../../dal';
import type { User } from '../../shared';
import verifyCredentials from './verify-credentials';

const log = log4js.getLogger('auth');

export async function authLocal(username: string, password: string, done: Parameters<VerifyFunction>[2]): Promise<void> {
	log.debug('Authorization of user %s...', username);

	let user: User | null;

	try {
		user = await verifyCredentials(username, password);
	} catch (error) {
		log.error(error);
		done(error);
		return;
	}

	if (!user) {
		log.warn('Rejecting login for user %s!', username);
		done(null, false, { message: 'Incorrect login or password!' });
		return;
	}

	log.info('%s successfully authenticated!', username);

	done(null, user);

	try {
		await dal.users.saveLoginTime(user);
	} catch (error) {
		log.error('Failed to save login time for user %s!', username, error);
	}
}
