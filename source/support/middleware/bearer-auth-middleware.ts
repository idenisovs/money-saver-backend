import passport from 'passport';

export const bearerAuth = passport.authenticate('bearer', { session: false });
