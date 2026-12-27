import { Router } from 'express';

import createFile from './create-file';
import getFile from './get-file';
import getFiles from './get-files';
import downloadFile from './download-file';
import removeFile from './remove-file';
import handleFileError from './handle-file-error';
import uploadFile from './upload-file';

const files = Router();

files.get('/', getFiles);
files.post('/', uploadFile, createFile);
files.get('/:id', getFile);
files.get('/:id/download', downloadFile);
files.delete('/:id', removeFile);

files.use(handleFileError);

export default files;
