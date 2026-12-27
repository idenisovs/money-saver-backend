import dal from '../../dal';
import { User } from '../../shared';
import NotFoundError from '../../support/errors/not-found-error';

export async function getFileMetadata(user: User, id: string) {
	const file = await dal.files.getById(id, user);

	if (!file) {
		throw new NotFoundError(`File ${id} not found.`);
	}

	return file;
}
