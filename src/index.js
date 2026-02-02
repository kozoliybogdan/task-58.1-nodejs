import { randomBytes } from 'crypto'
import { generateHash, generatePasswordHash, verifyPassword } from './cryptoUtils.js'

console.log('SHA-256:', generateHash('Hello, World!'))

const password = 'superSecret123'
const salt = randomBytes(16).toString('hex')

const hash = generatePasswordHash(password, salt)
console.log('Password hash:', hash)

console.log('Verify correct:', verifyPassword(password, hash, salt))
console.log('Verify wrong:', verifyPassword('wrongPass', hash, salt))