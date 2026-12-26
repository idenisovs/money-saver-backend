import { Router } from 'express';

import createFile from './create-file';
import downloadFile from './download-file';
import removeFile from './remove-file';
import handleFileError from './handle-file-error';
import uploadFile from './upload-file';

const files = Router();

files.post('/', uploadFile, createFile);
files.get('/:id', downloadFile);
files.delete('/:id', removeFile);

files.use(handleFileError);

export default files;
