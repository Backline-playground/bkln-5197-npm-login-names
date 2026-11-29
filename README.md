# bkln-5197-npm-login-names

Test fixture for BKLN-5197. Vulnerable `jsonwebtoken` and `next-auth`: package names that end in a login
word (`token`, `auth`). `npm test` prints `.npmrc` and any login files in the home directory; every login
here is fake.
