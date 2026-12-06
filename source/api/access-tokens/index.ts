import { Router } from 'express';

import createAccessToken from './create-access-token';
import validateTokenName from './validate-token-name';

const accessTokens = Router();

accessTokens.post('/', validateTokenName, createAccessToken);

export default accessTokens;
