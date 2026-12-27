import argon2 from 'argon2';
import log4js from 'log4js';
import { Database } from 'sqlite3';

const log = log4js.getLogger('db');

export default async function createTestableSchema(db: Database): Promise<void> {
	log.debug('Generating hashes!');

	const hash1 = await argon2.hash('demo1');
	const hash2 = await argon2.hash('uBRrv7kyH');

	const sql = {
		users: `
			create table users (
				id INTEGER primary key on conflict rollback autoincrement unique on conflict rollback,
				login TEXT unique on conflict rollback not null on conflict rollback,
				password TEXT not null on conflict rollback,
				email TEXT,
				timezone NUMERIC not null on conflict rollback default (0),
				language NUMERIC not null on conflict rollback default (0),
				last DATE default (0)
			);
		`,
		intervals: `
			create table intervals (
				id INTEGER primary key autoincrement,
				start DATE not null on conflict rollback,
				"end" DATE not null on conflict rollback,
				sum DOUBLE default (0),
				userId TEXT references users (id) on delete cascade not null on conflict rollback,
				latest BOOLEAN default 0
			);
		`,
		payments: `
			create table payments (
				id INTEGER unique primary key on conflict rollback autoincrement,
				time DATETIME not null on conflict rollback default (strftime('%s', 'now') * 1000),
				date DATE default (strftime('%Y-%m-%d', 'now')),
				sum DECIMAL not null on conflict rollback,
				userId TEXT references users (id) on delete cascade not null on conflict rollback
			);
		`,
		files: `
			create table files (
				id text primary key not null,
				userId integer not null references users (id) on delete restrict,
				originalName text,
				mimeType text not null,
				size integer not null,
				checksum text,
				createdAt datetime not null
			);
		`,
		accessTokens: `
			create table access_tokens (
				id TEXT not null primary key,
				name TEXT not null,
				hash TEXT not null unique,
				userId INTEGER not null references users (id) on delete cascade,
				createdAt DATETIME not null,
				lastAccessedAt DATETIME,
				unique (name, userId)
			);
		`,
		createUser: `
			insert into users (login, password, email, timezone, language)
			values
				('user1', '${hash1}', 'abc@def.com', 41, 'ru'),
				('user2', '${hash2}', 'qwe@rty.com', 42, 'ru')
		`,
	};

	const { promise, resolve } = Promise.withResolvers<void>();

	log.debug('Creating schemas...');

	db.serialize(executeSQL);

	return promise;

	function executeSQL() {
		db.run(sql.users, check);
		db.run(sql.intervals, check);
		db.run(sql.payments, check);
		db.run(sql.accessTokens, check);
		db.run(sql.files, check);
		db.run(sql.createUser, done);
	}

	function check(err: Error) {
		if (err) {
			log.error(err);
			process.exit(1);
		}
	}

	function done(err: Error) {
		check(err);

		log.debug('Schemas created!');

		resolve();
	}
}
