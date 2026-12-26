import { randomBytes } from 'node:crypto';

import dal from '../../dal';
import type { User } from '../../shared';
import UniqueConstraintError from '../../support/errors/unique-constraint-error';
import type CreateAccessTokenResult from './create-access-token-result';
import { hashToken } from './hash-token';

export async function createAccessToken(name: string, user: User): Promise<CreateAccessTokenResult> {
	const token = randomBytes(32).toString('base64url');
	const hash = hashToken(token);
	const accessToken = { name, hash };

	try {
		const id = await dal.accessTokens.create(accessToken, user);

		return { id, token };
	} catch (error) {
		if (isDuplicateTokenName(error)) {
			throw new UniqueConstraintError('An access token with this name already exists.', 'name', error);
		}

		throw error;
	}
}

function isDuplicateTokenName(error: unknown): error is Error {
	if (!(error instanceof Error) || !('code' in error) || error.code !== 'SQLITE_CONSTRAINT') {
		return false;
	}

	return error.message.endsWith('UNIQUE constraint failed: access_tokens.name, access_tokens.userId');
}
