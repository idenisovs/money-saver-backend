import { Request, Response } from 'express';
import bl from '../../bl';
import { User } from '../../shared';

export default async function downloadFile(req: Request<{ id: string }>, res: Response) {
	const result = await bl.files.get(req.user as User, req.params.id);

	res.set('Cache-Control', 'private, no-store');
	res.set('X-Content-Type-Options', 'nosniff');
	res.set('Content-Disposition', 'attachment');

	res.type('application/octet-stream').send(result.data);
}
