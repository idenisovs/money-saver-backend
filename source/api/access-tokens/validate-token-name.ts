import { NextFunction, Request, Response } from 'express';
import http from 'http-status';

export default function validateTokenName(req: Request, res: Response, next: NextFunction): void {
	const name: unknown = req.body?.name;
	const trimmedName = typeof name === 'string' ? name.trim() : '';

	if (!trimmedName) {
		res.status(http.BAD_REQUEST).json({ message: 'A token name is required.' });
		return;
	}

	req.body.name = trimmedName;
	next();
}
