export default function getUserIdForSession(user: any, done: (err: any, userId?: number) => void) {
	done(null, user.id);
}
