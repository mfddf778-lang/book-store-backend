# Book Store Backend 📚

**Express + MongoDB** backend for a simple book store application (users, categories, books, auth).

---

## 🚀 Features

- User registration & authentication (JWT)
- Book and category models (Mongoose)
- CORS-enabled API
- Example GitHub Actions CI workflow (runs tests/lint if present)

---

## 🧰 Tech stack

- Node.js
- Express
- MongoDB (Mongoose)
- JWT for authentication

---

## ⚡ Quick start

1. Install dependencies

   ```bash
   npm install
   ```

2. Copy and configure environment variables

   - Copy `.env.example` → `.env` and set your values (DB, PORT, JWT_SECRET)

3. Run in development

   ```bash
   npm run dev
   ```

4. Run production

   ```bash
   npm start
   ```

---

## 📁 Environment variables

See `.env.example`. Typical values:

```
DB=mongodb://localhost:27017/bookstore
PORT=3000
JWT_SECRET=your_jwt_secret_here
```

> **Important:** Do not commit `.env` — it's ignored by `.gitignore`. Use `.env.example` to document required values.

---

## 🔧 Scripts

- `npm start` — start server (production)
- `npm run dev` — start server with nodemon (development)
- `npm test` — placeholder (add tests to enable)
- `npm run lint` — runs ESLint if configured

---

## 🔁 API (example endpoints)

- POST `/users/register` — create user
- POST `/users/login` — authenticate and get token
- GET `/books` — list books
- POST `/books` — create book (auth required)
- GET `/books/:id` — get book details

(See the router files in `routers/` for full behavior and validation.)

---

## ✅ CI & Quality

A GitHub Actions workflow is included at `.github/workflows/nodejs.yml`. To enforce linting and tests in CI, add an ESLint configuration and tests; CI will run them automatically.

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: describe change"`
4. Push and open a PR

Please include tests and update documentation for major changes.

---

## 📜 License

MIT — see `LICENSE`

---

## 📬 Contact

If you want help improving this project (tests, linting, Docker, or deploy), open an issue or reach out via the repository.
