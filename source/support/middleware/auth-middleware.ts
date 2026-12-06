import { NextFunction, Request, Response } from 'express';

import { bearerAuth } from './bearer-auth-middleware';
import { userAuth } from './user-auth-middleware';

export function auth(req: Request, res: Response, next: NextFunction) {
	if (req.headers.authorization) {
		return bearerAuth(req, res, next);
	}

	return userAuth(req, res, next);
}
