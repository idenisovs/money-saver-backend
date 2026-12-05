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

The `authenticate` middleware runs Passport’s local strategy, which uses the `auth` function in `auth-local.ts` to verify the user’s credentials. If authentication succeeds, the middleware passes the request to the `completeAuthentication` handler.

The `completeAuthentication` handler sends the authenticated user object as the JSON response body.
