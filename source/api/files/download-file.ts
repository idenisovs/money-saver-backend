import { Request, Response } from 'express';
import bl from '../../bl';
import { User } from '../../shared';

export default async function downloadFile(req: Request<{ id: string }>, res: Response) {
	const data = await bl.files.download(req.user as User, req.params.id);

	res.set('Cache-Control', 'private, no-store');
	res.set('X-Content-Type-Options', 'nosniff');
	res.set('Content-Disposition', 'attachment');

	res.type('application/octet-stream').send(data);
}
