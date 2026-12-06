import passport from 'passport';
import log4js from 'log4js';

import { localStrategy, bearerStrategy } from './strategies';

import getUserIdForSession from './get-user-id-for-session';
import loadUserFromSessionId from './load-user-from-session-id';

const log = log4js.getLogger('passport');

passport.use(bearerStrategy);
passport.use(localStrategy);

passport.serializeUser(getUserIdForSession);
passport.deserializeUser(loadUserFromSessionId);

log.debug('passport.js is configured!');

export default passport;
