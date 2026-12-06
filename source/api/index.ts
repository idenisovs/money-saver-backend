import { Router } from 'express';
import log4js from 'log4js';

import intervalsApi from './intervals';
import paymentsApi from './payments';
import authApi from './auth';
import healthApi from './health';
import versionApi from './version';
import usersApi from './users';
import propertiesApi from './properties';
import timezonesApi from './timezones';
import summaryApi from './summary';
import expensesApi from './expenses';
import accessTokensApi from './access-tokens';

import { auth, bearer } from '../support/middleware';

const log = log4js.getLogger('api');

const api = Router();

api.use('/payments', bearer, auth, paymentsApi);
api.use('/intervals', bearer, auth, intervalsApi);
api.use('/expenses', bearer, auth, expensesApi);
api.use('/auth', authApi);
api.use('/access-tokens', auth, accessTokensApi);
api.use('/health', healthApi);
api.use('/version', versionApi);
api.use('/summary', bearer, auth, summaryApi);
api.use('/properties', auth, propertiesApi);
api.use('/timezones', timezonesApi);
api.use('/users', usersApi);

log.debug('API module is up!');

export default api;
