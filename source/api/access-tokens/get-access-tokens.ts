import { Request, Response } from 'express';

import dal from '../../dal';
import type { User } from '../../shared';

export default async function getAccessTokens(req: Request, res: Response): Promise<void> {
	const tokens = await dal.accessTokens.getAll(req.user as User);
	res.set('Cache-Control', 'no-store').json(tokens);
}
