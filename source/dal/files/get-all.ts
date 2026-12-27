import { User } from '../../shared';
import db from '../db';
import done from '../done';
import { FileMetadata } from './file-metadata';

const sql = `
	select id, originalName, mimeType, size, checksum, createdAt
	from files
	where userId = $userId
	order by createdAt desc, id
`;

export function getAll(user: User): Promise<FileMetadata[]> {
	const params = { $userId: user.id };

	const { promise, resolve, reject } = Promise.withResolvers<FileMetadata[]>();

	db.all(sql, params, done<FileMetadata[]>(resolve, reject));

	return promise;
}
