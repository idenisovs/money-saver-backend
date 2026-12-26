import { readFile } from 'node:fs/promises';
import dal from '../../dal';
import { User } from '../../shared';
import NotFoundError from '../../support/errors/not-found-error';
import filePath from './file-path';

export async function getFile(user: User, id: string) {
	const file = await dal.files.getById(id, user);

	if (!file) {
		throw new NotFoundError(`File ${id} not found.`);
	}

	const path = filePath(file);

	try {
		const data = await readFile(path);

		return { file, data };
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
			throw new NotFoundError('File not found.');
		}

		throw error;
	}
}
