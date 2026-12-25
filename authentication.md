# Authentication

The Money Saver backend uses Passport.js to implement its authentication strategies.

## Setup

```mermaid
flowchart TD
    d([daemon])
    p(support/passport/index.ts)
    d --> p

    c1>The daemon uses Passport.js middleware]
    c2>This module configures Passport.js]
    c3>The strategy is defined in support/passport/strategies/local.ts]

    c1 -.-> d
    c2 -.-> p

    ls(Local strategy)

    p --registers--> ls

    c3 --> ls

    blls[bl/auth/auth-local.ts]

    ls --calls--> blls

    c4>This module handles username and password authentication]
    c4 --> blls

    bs(Bearer strategy)
    p --registers--> bs

    c7>The strategy is defined in support/passport/strategies/bearer.ts]
    c7 --> bs

    blbs[bl/auth/auth-bearer.ts]
    bs --calls--> blbs

    c8>This module verifies an access token and looks up its user]
    c8 --> blbs

    su[getUserIdForSession]
    p --serializeUser--> su
    c5>After a successful login, Passport stores the user ID in the session]
    c5 --> su

    du[loadUserFromSessionId]
    p --deserializeUser--> du
    c6>On later requests, Passport loads the user from the stored ID and sets req.user]
    c6 --> du
```

## The user authentication procedure

Authentication begins when the client sends a `POST` request to `/api/auth`.

The request body must include `username` and `password`, as shown below.

```json
{
  "username": "user1",
  "password": "password1"
}
```

The route then passes the request to the `authenticate` middleware.

```mermaid
flowchart LR
    req([req])
    api["/api/auth"]
    auth[authenticate]
    comp([completeAuthentication])

    req --POST--> api --> auth

    amw["passport.authenticate('local')"]

    auth -.-> amw
    amw -.-> auth
    auth --> comp
```

The `authenticate` middleware runs Passport’s local strategy, which uses the `authLocal` function in `auth-local.ts` to verify the user’s credentials. If authentication succeeds, the middleware passes the request to the `completeAuthentication` handler.

The `completeAuthentication` handler sends the authenticated user object as the JSON response body.

## The access token creation procedure

An authenticated user can send a `POST` request to `/api/access-tokens` using their session cookie. The JSON body must include a non-blank `name`, as shown below.

```json
{
  "name": "CLI"
}
```

The route uses `userAuth` to check the session and `validateTokenName` to validate and trim the name. An invalid name receives `400 Bad Request`.

The handler generates a random token and stores its SHA-256 hash with the name and the user’s ID. It returns `201 Created` with the token’s ID and its plain value in the JSON body.

```json
{
  "id": "01a2ad87-5c73-7996-9e99-049c642d3504",
  "token": "<access-token>"
}
```

The client saves the token from this response and sends it with later requests.

## The bearer token authentication procedure

The client sends the access token in the `Authorization` header of a request to an endpoint that accepts bearer authentication.

```http
Authorization: Bearer <access-token>
```

The `auth` middleware sees the header and calls `bearerAuth`. That middleware runs Passport’s bearer strategy with session creation disabled.

```mermaid
flowchart LR
    req([req])
    auth[auth middleware]
    bearer[bearerAuth middleware]
    verify[authBearer]
    lookup[getByHashedAccessToken]
    handler([Endpoint handler])

    req --Authorization header--> auth --> bearer
    bearer --Passport bearer strategy--> verify
    verify --SHA-256 hash--> lookup
    lookup --User--> verify
    verify --Authenticated user--> bearer
    bearer --Sets req.user--> handler
```

The `authBearer` function hashes the supplied token and calls `getByHashedAccessToken` to find its owner. If Passport receives a user, it sets `req.user` and passes the request to the endpoint handler. An unknown token receives `401 Unauthorized`.

## The protection of endpoints

The `/api/payments`, `/api/intervals`, `/api/expenses`, and `/api/summary` routes use the `auth` middleware defined in `support/middleware/auth-middleware.ts`. Requests with an `Authorization` header go through `bearerAuth`. Requests without the header go through `userAuth`.

The `/api/access-tokens` and `/api/properties` routes use `userAuth` directly. This middleware calls Passport’s `req.isAuthenticated()` method. If the user is authenticated, it passes the request to the next handler. Otherwise, it responds with `401 Unauthorized`.

## The logout procedure

Logout begins when the client sends a `GET` request to `/api/auth/logout`. The route uses the `userAuth` middleware to check that the user is authenticated before calling the `logout` handler.

```mermaid
flowchart TD
    req([req])
    api["/api/auth/logout"]
    auth[userAuth middleware]
    handler[logout handler]
    passport["req.logout(done)"]

    req --GET--> api --> auth
    auth --Authenticated--> handler --> passport
    auth --Unauthenticated--> unauthorized[401 Unauthorized]
    passport --Success--> ok[200 OK]
    passport --Error--> error[500 Internal Server Error]
```

The `logout` handler calls Passport’s `req.logout()` method to clear the authenticated user from the request and remove the login from the session.

The handler waits for Passport’s callback. On success, it sends `200 OK` with an empty body. If logout fails, it logs the error and sends `500 Internal Server Error` with an empty body.
