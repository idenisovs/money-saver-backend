import { Database } from 'sqlite3';
import log4js from 'log4js';

const log = log4js.getLogger('db');

const sql = `
	pragma foreign_keys = on
`;

export default async function enableForeignKeys(db: Database): Promise<void> {
	const { promise, resolve } = Promise.withResolvers<void>();

	db.run(sql, done);

	return promise;

	function done(err: Error) {
		if (err) {
			log.error(err);
		}

		log.debug('Foreign key support shall be enabled now!\n');

		resolve();
	}
}
