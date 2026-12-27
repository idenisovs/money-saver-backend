import { FileMetadata } from './file-metadata';
import { User } from '../../shared';
import db from '../db';
import done from '../done';

const sql = `
	select id, originalName, mimeType, size, checksum, createdAt
	from files
	where id = $id and userId = $userId
`;

export function getById(id: string, user: User): Promise<FileMetadata | undefined> {
	const params = { $id: id, $userId: user.id };

	const { promise, resolve, reject } = Promise.withResolvers<FileMetadata | undefined>();

	db.get(sql, params, done(resolve, reject));

	return promise;
}
