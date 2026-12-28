import { unlink } from 'node:fs/promises';

import dal from '../../dal';
import type { RemoveFileResponse, User } from '../../shared';
import NotFoundError from '../../support/errors/not-found-error';
import filePath from './file-path';

export async function removeFile(user: User, fileId: string): Promise<RemoveFileResponse> {
	const existingFile = await dal.files.getById(fileId, user);

	if (!existingFile) {
		throw new NotFoundError('File not found.');
	}

	await dal.files.remove(fileId, user);

	const path = filePath(existingFile);

	try {
		await unlink(path);
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
			throw new NotFoundError('File not found.');
		}

		throw error;
	}

	return {
		message: 'ok',
		file: existingFile
	};
}
