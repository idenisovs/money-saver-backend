import { randomBytes } from 'node:crypto';

import dal from '../../dal';
import { User } from '../../shared';
import type CreateAccessTokenResult from './create-access-token-result';
import { hashToken } from './hash-token';

export async function createAccessToken(name: string, user: User): Promise<CreateAccessTokenResult> {
	const token = randomBytes(32).toString('base64url');
	const hash = hashToken(token);
	const id = await dal.accessTokens.create({ name, hash }, user);
	return { id, token };
}
