import passport from 'passport';

export const bearer = passport.authenticate('bearer', { session: false });
