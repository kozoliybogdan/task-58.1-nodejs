import { jest } from '@jest/globals'
import { generateHash, generatePasswordHash, verifyPassword } from '../src/cryptoUtils.js'

describe('DZ 58.1 crypto utils', () => {
    test('generateHash: SHA-256 for "Hello, World!"', () => {
        const result = generateHash('Hello, World!')
        expect(result).toBe('dffd6021bb2bd5b0af676290809ec3a53191dd81c7f70a4b28688a362182986f')
    })

    test('generatePasswordHash: PBKDF2 deterministic with fixed salt', () => {
        const hash = generatePasswordHash('superSecret123', 'abcd', 10000, 64, 'sha512')
        expect(hash).toBe(
            '504754b39f122dd51e1f681508be41c507ac2df02766ca3a3ba3aec638831844ae4ae41fbe634e701d27ef1d805bd09cd830b052ffd48d8e91739800d0e4d061'
        )
    })

    test('verifyPassword: true for correct password', () => {
        const salt = 'abcd'
        const storedHash = generatePasswordHash('superSecret123', salt)
        expect(verifyPassword('superSecret123', storedHash, salt)).toBe(true)
    })

    test('verifyPassword: false for wrong password', () => {
        const salt = 'abcd'
        const storedHash = generatePasswordHash('superSecret123', salt)
        expect(verifyPassword('wrongPass', storedHash, salt)).toBe(false)
    })

    test('verifyPassword: false for invalid storedHash (non-hex)', () => {
        expect(verifyPassword('pass', 'not-a-hex', 'salt')).toBe(false)
    })

    test('generatePasswordHash throws on invalid params', () => {
        expect(() => generatePasswordHash(123, 'salt')).toThrow()
        expect(() => generatePasswordHash('pass', null)).toThrow()
        expect(() => generatePasswordHash('pass', 'salt', 0)).toThrow()
    })
})