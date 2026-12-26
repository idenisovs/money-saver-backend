import { NextFunction, Request, Response } from 'express';

import NotFoundError from '../../support/errors/not-found-error';

export default function handleFileError(error: unknown, _req: Request, res: Response, next: NextFunction) {
	if (!(error instanceof NotFoundError)) {
		return next(error);
	}

	const body = { message: error.message };

	res.status(404).json(body);
}
