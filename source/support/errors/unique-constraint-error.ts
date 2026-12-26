export default class UniqueConstraintError extends Error {
	constructor(message: string, readonly field: string, cause: Error) {
		super(message, { cause });
	}
}
