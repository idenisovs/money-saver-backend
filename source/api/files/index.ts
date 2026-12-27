import { Router } from 'express';

import parseFileUpload from './parse-file-upload';
import getFileMetadata from './get-file-metadata';
import getFileList from './get-file-list';
import downloadFile from './download-file';
import removeFile from './remove-file';
import handleFileError from './handle-file-error';
import uploadFile from './upload-file';

const files = Router();

files.get('/', getFileList);
files.post('/', parseFileUpload, uploadFile);
files.get('/:id', getFileMetadata);
files.get('/:id/download', downloadFile);
files.delete('/:id', removeFile);

files.use(handleFileError);

export default files;
