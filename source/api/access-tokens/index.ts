import { Router } from 'express';

import createAccessToken from './create-access-token';
import getAccessTokens from './get-access-tokens';
import validateTokenName from './validate-token-name';

const accessTokens = Router();

accessTokens.get('/', getAccessTokens);
accessTokens.post('/', validateTokenName, createAccessToken);

export default accessTokens;
