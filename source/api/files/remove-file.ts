import { Request, Response } from 'express';
import bl from '../../bl';
import { User } from '../../shared';

export default async function removeFile(req: Request<{ id: string }>, res: Response) {
	await bl.files.remove(req.user as User, req.params.id);

	res.sendStatus(204);
}
