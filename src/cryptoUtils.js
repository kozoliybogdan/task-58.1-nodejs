console.log('#57. JavaScript homework example file')

import crypto from 'crypto'

function generateHash(input) {
  if (typeof input !== 'string') {
    throw new TypeError('input must be a string')
  }

  return crypto.createHash('sha256').update(input, 'utf8').digest('hex')
}

function generatePasswordHash(
  password,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512'
) {
  if (typeof password !== 'string') {
    throw new TypeError('password must be a string')
  }
  if (typeof salt !== 'string') {
    throw new TypeError('salt must be a string')
  }
  if (!Number.isInteger(iterations) || iterations <= 0) {
    throw new TypeError('iterations must be a positive integer')
  }
  if (!Number.isInteger(keylen) || keylen <= 0) {
    throw new TypeError('keylen must be a positive integer')
  }
  if (typeof digest !== 'string' || !digest) {
    throw new TypeError('digest must be a non-empty string')
  }

  const derivedKey = crypto.pbkdf2Sync(
    password,
    salt,
    iterations,
    keylen,
    digest
  )

  return derivedKey.toString('hex')
}

function verifyPassword(
  inputPassword,
  storedHash,
  salt,
  iterations = 10000,
  keylen = 64,
  digest = 'sha512'
) {
  if (
    typeof inputPassword !== 'string' ||
    typeof storedHash !== 'string' ||
    typeof salt !== 'string'
  ) {
    return false
  }

  if (!/^[0-9a-fA-F]*$/.test(storedHash) || storedHash.length % 2 !== 0) {
    return false
  }

  let storedBuffer
  try {
    storedBuffer = Buffer.from(storedHash, 'hex')
  } catch {
    return false
  }

  const computedBuffer = crypto.pbkdf2Sync(
    inputPassword,
    salt,
    iterations,
    keylen,
    digest
  )

  if (storedBuffer.length !== computedBuffer.length) {
    return false
  }

  return crypto.timingSafeEqual(storedBuffer, computedBuffer)
}

export { generateHash, generatePasswordHash, verifyPassword }