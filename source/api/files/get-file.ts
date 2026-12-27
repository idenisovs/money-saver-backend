import { Request, Response } from 'express';

import bl from '../../bl';
import type { User } from '../../shared';

export default async function getFile(req: Request<{ id: string }>, res: Response): Promise<void> {
	const file = await bl.files.get(req.user as User, req.params.id);

	res.set('Cache-Control', 'no-store').json(file);
}
