import { Request, Response } from 'express';

import dal from '../../dal';
import type { User } from '../../shared';

export default async function getFileList(req: Request, res: Response): Promise<void> {
	const files = await dal.files.getAll(req.user as User);

	res.set('Cache-Control', 'no-store').json(files);
}
