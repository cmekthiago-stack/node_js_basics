import * as crypto from "node:crypto"; 


// build in node js module
// security related tasks
//creating random UUID, IDs
// creating secure token
// hashing data
// to verify of the data was nt changed
//encrypt/decrypt

// crypto.randomUUID
// unique ID
// user id, order id, session id

const requestId = crypto.randomUUID()
console.log(requestId)

// crypto.randomBytes

// password reset token
// email verification
// session secret, api keys
 