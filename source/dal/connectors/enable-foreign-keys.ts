import { Database } from 'sqlite3';
import log4js from 'log4js';

const log = log4js.getLogger('db');

const sql = `
	pragma foreign_keys = on
`;

export default function enableForeignKeys(db: Database): Promise<void> {
	return new Promise(((resolve) => {
		db.run(sql, (err: Error) => {
			if (err) {
				log.error(err);
			}

			log.debug('Foreign key support shall be enabled now!\n');

			resolve();
		});
	}));
}
