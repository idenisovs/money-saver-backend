import { Request, Response } from 'express';

import bl from '../../bl';
import { User } from '../../shared';

export default async function createFile(req: Request, res: Response) {
	const upload = req.file;

	if (!upload?.size) {
		return res.sendStatus(400);
	}

	const user = req.user as User;
	const { buffer, mimetype, originalname } = upload;

	const file = await bl.files.create(user, buffer, mimetype, originalname);

	res.location('/api/files/' + file.id).status(201).json(file);
}
