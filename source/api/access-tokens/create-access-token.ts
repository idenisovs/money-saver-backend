import { Request, Response } from 'express';
import http from 'http-status';
import log4js from 'log4js';

import bl from '../../bl';
import type { User } from '../../shared';
import UniqueConstraintError from '../../support/errors/unique-constraint-error';

const log = log4js.getLogger('create-access-token');

export default async function createAccessToken(req: Request, res: Response): Promise<void> {
	const name: string = req.body.name;
	const user = req.user as User;

	try {
		const result = await bl.accessTokens.create(name, user);
		res.set('Cache-Control', 'no-store').status(http.CREATED).json(result);
	} catch (error) {
		if (error instanceof UniqueConstraintError) {
			res.status(http.CONFLICT).json({ field: error.field, message: error.message });
			return;
		}

		log.error(error);
		res.status(http.INTERNAL_SERVER_ERROR).json({ message: 'Failed to create access token.' });
	}
}
