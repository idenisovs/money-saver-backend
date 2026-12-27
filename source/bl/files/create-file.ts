import { FileMetadata } from '../../dal/files/file-metadata';
import { hash, randomUUID } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import config from '../../config';
import dal from '../../dal';
import { User } from '../../shared';
import filePath from './file-path';

export async function createFile(
	user: User,
	data: Buffer,
	mimeType: string,
	originalName: string | null = null,
) {
	const checksum = hash('sha256', data, 'hex');

	const file: FileMetadata = {
		id: randomUUID(),
		originalName,
		mimeType,
		size: data.length,
		checksum,
		createdAt: new Date().toISOString(),
	};

	const path = filePath(file);

	await mkdir(config.FILES_PATH, { recursive: true, mode: 0o700 });

	try {
		await writeFile(path, data, { flag: 'wx', mode: 0o600 });
		await dal.files.create(file, user);
	} catch (error) {
		if ((error as NodeJS.ErrnoException).code !== 'EEXIST') {
			await rm(path, { force: true });
		}

		throw error;
	}

	return file;
}
