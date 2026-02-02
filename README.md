# ДЗ 58.1 — Криптографічні функції (Node.js)

Реалізація захищених криптографічних функцій з використанням вбудованого модуля `crypto` у Node.js.

## Запуск

```bash
npm install
npm test
npm start
```

## Реалізовано

- `generateHash(input)` - SHA-256, повертає hex рядок  
- `generatePasswordHash(password, salt, iterations, keylen, digest)` - PBKDF2  
  (за замовчуванням: 10000 ітерацій, 64 байти, sha512)
- `verifyPassword(inputPassword, storedHash, salt, iterations, keylen, digest)` - перевірка пароля з використанням PBKDF2 та `timingSafeEqual`

## Тести

Тести написані на Jest і перевіряють наступні аспекти:
- SHA-256 для відомого рядка
- PBKDF2 для фіксованих параметрів
- правильну та неправильну валідацію пароля
- обробку некоректного `storedHash`

## Команди

```bash
npm install
npm test
npm start
```