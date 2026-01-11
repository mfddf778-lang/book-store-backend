# Book Store Backend

Simple Express + MongoDB backend for a book store project.

## Quick start

1. Install dependencies

   npm install

2. Create a `.env` file (example `.env.example` values) and set your MongoDB URI and JWT secret.

3. Run locally

   npm run dev

4. Prepare to push to GitHub

   - Initialize Git: `git init`
   - Add all files: `git add .`
   - Commit: `git commit -m "chore: initial commit"`
   - Create remote repo on GitHub and add remote: `git remote add origin https://github.com/<USERNAME>/<REPO>.git`
   - Push: `git branch -M main` then `git push -u origin main`

> Note: Make sure `.env` is not committed. This repository includes a `.gitignore` that ignores `.env` files.

## CI

A GitHub Actions workflow has been added to run Node tests/lint on push and PR to `main`. Update the workflow if you add tests or linters.

## License

MIT (see `LICENSE`)
