import { Request, Response } from 'express';

import bl from '../../bl';
import type { User } from '../../shared';

export default async function getFileMetadata(req: Request<{ id: string }>, res: Response): Promise<void> {
	const file = await bl.files.getFileMetadata(req.user as User, req.params.id);

	res.set('Cache-Control', 'no-store').json(file);
}
