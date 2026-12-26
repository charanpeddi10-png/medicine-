# Medicycle

Medicycle is a student prototype of a website for donating unused, unexpired medicines to people who need them.

Live site: https://medicine-sharing.vercel.app

## What works now

- Home, Donate and Contact pages
- A donate form with a photo preview
- Form checks: every field is filled in, the expiry date is after today, and the quantity is a whole number of at least 1

There is no backend yet. The form does not send or save anything, and no medicines are collected or delivered.

## What is planned

- Reading the expiry date from the photo (OCR)
- Safety checks before a medicine is listed
- Matching donations with people nearby and notifying them
- Arranging pickup, delivery or drop-off

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```
npm install
npm start
```

Then open http://localhost:3000.

## Test it

```
npm test
```

This starts Jest in watch mode. Press `a` to run all tests and `q` to quit.

To check the production build, run `npm run build`.

## Built with

- React 19 (Create React App)
- React Router 7
- Tailwind CSS 3
- Jest and React Testing Library
