import { Router } from 'express';
import passport from 'passport';

import { userAuth } from '../../support/middleware';

import getUserAuth from './get-user-auth';
import completeAuthentication from './complete';
import logout from './logout';

const authenticate = passport.authenticate('local');

const auth = Router();

auth.get('/', getUserAuth);
auth.post('/', authenticate, completeAuthentication);
auth.get('/logout', userAuth, logout);

export default auth;
