# Project instructions

## Scope of changes

- Keep changes strictly within the user's request. Do not add files or tests unless the user asks for them.
- Use `git mv` to move or rename tracked files.

## Code readability

- In TypeScript and JavaScript files, order all function definitions from top to bottom in call order. If A calls B and B calls C, define them in the order A → B → C.
- Keep nesting shallow. Use early returns for error cases and give intermediate values descriptive names when a call would otherwise contain another call or a multiline object literal.
- Break long expressions and method chains into smaller steps using descriptive intermediate variables.
- Separate control-flow blocks such as `if`/`else`, `try`/`catch`/`finally`, loops, and `switch` statements from surrounding code with a blank line before and after each complete block when adjacent code exists. Keep related clauses within the same block together.
- Define named types separately for structured data such as database rows. For example, the DAL `properties` module defines `PropertiesRecord` in [properties-record.ts](source/dal/properties/properties-record.ts).
- Extract callbacks with their own logic into named functions. Reuse an existing helper when it already handles the result correctly.
- Write SQL queries in lowercase whenever possible. Preserve case-sensitive identifiers and string literals.
- For SQL operations, define the query separately and put bindings in a local `params` variable. Pass `sql` and `params` to the database call, as in [save-properties.ts](source/dal/properties/save-properties.ts).

```ts
const params = {
	$id: user.id,
	$hash: properties.password.hash,
	$email: properties.email,
	$timezone: properties.timezone,
	$language: properties.language,
};

db.run(sql, params, done<void>(resolve, reject));
```
