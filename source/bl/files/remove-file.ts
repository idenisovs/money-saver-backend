import { unlink } from 'node:fs/promises';

import dal from '../../dal';
import { User } from '../../shared';
import NotFoundError from '../../support/errors/not-found-error';
import filePath from './file-path';

export async function removeFile(user: User, id: string) {
	const file = await dal.files.getById(id, user);

	if (!file) {
		throw new NotFoundError('File not found.');
	}

	await dal.files.remove(id, user);

	const path = filePath(file);

	try {
		await unlink(path);
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
			throw new NotFoundError('File not found.');
		}

		throw error;
	}

	return true;
}
