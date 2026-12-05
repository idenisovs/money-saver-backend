import argon2 from 'argon2';
import dal from '../../dal';
import type { User } from '../../shared';

export default async function verifyCredentials(username: string, password: string): Promise<User | null> {
	const user = await dal.users.getByName(username);

	if (!user) {
		return null;
	}

	const { password: passwordHash, ...authenticatedUser } = user;

	if (!passwordHash) {
		throw new Error('Stored password hash is missing!');
	}

	const passwordMatches = await argon2.verify(passwordHash, password);

	if (passwordMatches) {
		return authenticatedUser;
	}

	return passwordMatches ? authenticatedUser : null;
}
