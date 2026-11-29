import dal from '../../dal';
import { hashToken } from './hash-token';

export function verifyAccessToken(token: string): Promise<boolean> {
	const tokenHash = hashToken(token);

	return dal.accessTokens.tokenExists(tokenHash);
}
