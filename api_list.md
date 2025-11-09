# DevTinder APIs

authRouter
- POST /signup
- POST /login
- POST /logout 

profileRouter
- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password             -> Fogot Password

conectionRequestRouter
- POST/request/send/:status/:toUserId
- POST /request/review/:status/:requestId

userRouter
- GET /user/connections                -> Matches you got 
- GET /user/requests
- GET /user/feed                       -> Gets the profiles of other users 

Status: ignored, interested, accepted, rejected
