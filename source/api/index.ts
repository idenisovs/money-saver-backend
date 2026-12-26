import { Router } from 'express';
import log4js from 'log4js';

import filesApi from './files';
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

import { auth, userAuth } from '../support/middleware';

const log = log4js.getLogger('api');

const api = Router();

api.use('/payments', auth, paymentsApi);
api.use('/intervals', auth, intervalsApi);
api.use('/expenses', auth, expensesApi);
api.use('/auth', authApi);
api.use('/access-tokens', userAuth, accessTokensApi);
api.use('/health', healthApi);
api.use('/version', versionApi);
api.use('/summary', auth, summaryApi);
api.use('/properties', userAuth, propertiesApi);
api.use('/timezones', timezonesApi);
api.use('/users', usersApi);
api.use('/files', auth, filesApi);

log.debug('API module is up!');

export default api;
