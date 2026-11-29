import { createHash, randomBytes } from 'node:crypto';
import dal from '../../dal';
import { User } from '../../shared';

export async function createAccessToken(name: string, user: User): Promise<{ id: number; token: string }> {
	const token = randomBytes(32).toString('base64url');
	const tokenHash = createHash('sha256').update(token).digest('hex');
	const id = await dal.accessTokens.create({ name, token: tokenHash }, user);
	return { id, token };
}
