# Authentication

The Money Saver backend uses Passport.js to implement its authentication strategies.

## Passport.js setup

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
