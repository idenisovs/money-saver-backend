import { randomBytes } from 'node:crypto';

import dal from '../../dal';
import { User } from '../../shared';
import { hashToken } from './hash-token';

export async function createAccessToken(name: string, user: User): Promise<{ id: number; token: string }> {
	const token = randomBytes(32).toString('base64url');
	const hash = hashToken(token);
	const id = await dal.accessTokens.create({ name, hash }, user);
	return { id, token };
}
