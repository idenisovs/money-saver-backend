import { FileMetadata } from './file-metadata';
import { User } from '../../shared';
import db from '../db';
import done from '../done';

const sql = `
	insert into files (id, userId, originalName, mimeType, size, checksum, createdAt)
	values ($id, $userId, $originalName, $mimeType, $size, $checksum, $createdAt)
`;

export function createFile(file: FileMetadata, user: User): Promise<void> {
	const params = {
		$id: file.id,
		$userId: user.id,
		$originalName: file.originalName,
		$mimeType: file.mimeType,
		$size: file.size,
		$checksum: file.checksum,
		$createdAt: file.createdAt,
	};

	const { promise, resolve, reject } = Promise.withResolvers<void>();

	db.run(sql, params, done(resolve, reject));

	return promise;
}
