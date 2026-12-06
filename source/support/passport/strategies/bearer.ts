import { Strategy as BearerStrategy } from 'passport-http-bearer';

import bl from '../../../bl';

export const bearerStrategy = new BearerStrategy(bl.auth.bearer);
