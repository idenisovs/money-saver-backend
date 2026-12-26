import * as intervals from './intervals';
import * as payments from './payments';
import * as properties from './properties';
import * as users from './users';
import * as timezones from './timezones';
import * as expenses from './expenses';
import * as accessTokens from './access-tokens';
import * as files from './files';

const dal = {
	intervals,
	payments,
	users,
	properties,
	timezones,
	expenses,
	accessTokens,
	files,
};

export default dal;
