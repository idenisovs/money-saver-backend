import { Strategy as LocalStrategy } from 'passport-local';

import bl from '../../../bl';

export const localStrategy = new LocalStrategy(bl.auth.local);
