import { NextFunction, Request, Response } from 'express';
import multer from 'multer';

const options = {
	defParamCharset: 'utf8',
	limits: { files: 1, fields: 0, fileSize: 10 * 1024 * 1024 },
};

const upload = multer(options).single('file');

export default function parseFileUpload(req: Request, res: Response, next: NextFunction) {
	upload(req, res, completeUpload);

	function completeUpload(error?: unknown) {
		if (!error) {
			return next();
		}

		if (error instanceof multer.MulterError && error.code === 'LIMIT_FILE_SIZE') {
			return res.sendStatus(413);
		}

		res.sendStatus(400);
	}
}
