import { readFile } from 'node:fs/promises';
import { getFile } from './get-file';
import { User } from '../../shared';
import NotFoundError from '../../support/errors/not-found-error';
import filePath from './file-path';

export async function downloadFile(user: User, id: string) {
	const file = await getFile(user, id);
	const path = filePath(file);

	try {
		return await readFile(path);
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
			throw new NotFoundError('File not found.');
		}

		throw error;
	}
}
