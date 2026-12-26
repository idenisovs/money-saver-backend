import { FileMetadata } from '../../dal/files/file-metadata';
import { join } from 'node:path';
import config from '../../config';

export default function filePath(file: FileMetadata) {
	const extensions: Record<string, string> = { 'image/png': '.png', 'image/jpeg': '.jpg' };
	const extension = Object.hasOwn(extensions, file.mimeType) ? extensions[file.mimeType] : '';
	return join(config.FILES_PATH, file.id + extension);
}
