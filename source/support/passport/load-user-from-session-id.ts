import { User } from '../../shared';
import dal from '../../dal';

export default function loadUserFromSessionId(id: number, done: (err: any, user: any) => void) {
	dal.users.getById(id).then(success).catch(error);

	function success(user: User) {
		done(undefined, clean(user));
	}

	function error(err: Error) {
		done(err, null);
	}
}

function clean(user: User) {
	const result = { ...user };

	delete result.password;

	return result;
}
