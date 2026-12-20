# TODO

## !SECURITY
- JWT security hardening

## BRIEFS
- Create a column for the winning application
- Update brief migration
- selectWinningApplication endpoint (PUT briefs/setWinner) 
    - request body: briefId, applicationId 

## APPLICATIONS
- Create a nested route GET /creative/creativeId/applications
- Create a nested route GET briefs/briefId/applications
- Restrict post if brief deadline is in the past
- Rethinking the brief application update system (history of demo uploads) 
- GET / should display overall applications across all briefs on the app

## REGISTER
- Email verification

## AUTH
### Profile
- Create endpoint
- Profile required fields (username, profile picture, bio and more to come soon)
### Brute force protection for login
- Last login feature
- Failed login attempts field
- Blocked until timestamp

## FUTURE IMPROVEMENTS
- VERY IMPORTANT: Knex or not
- Account status (disabled, banned etc) with verification middlewares


