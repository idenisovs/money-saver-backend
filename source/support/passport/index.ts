import passport from 'passport';
import log4js from 'log4js';
import localStrategy from './strategies/local';
import getUserIdForSession from './get-user-id-for-session';
import deserialize from './deserialize';

const log = log4js.getLogger('passport');

passport.use(localStrategy);

passport.serializeUser(getUserIdForSession);

passport.deserializeUser(deserialize);

export default passport;

log.debug('Configured!');
