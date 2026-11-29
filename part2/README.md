# Part 2 – Communicating with server

This directory contains the three applications for Full Stack Open exercises 2.1–2.20.

- `courseinfo/` — exercises 2.1–2.5
- `phonebook/` — exercises 2.6–2.17
- `countries/` — exercises 2.18–2.20

Each application is an independent Vite + React project. Run `npm install` in the relevant project directory. Keep `node_modules/` and `dist/` out of Git.

## Course Information

```powershell
cd part2/courseinfo
npm install
npm run dev
```

Run `npm run build` to verify the production build.

## Phonebook

The Phonebook uses JSON Server on port 3001. Run the server and Vite in separate terminals.

Terminal 1:

```powershell
cd part2/phonebook
npm install
npm run server
```

Terminal 2:

```powershell
cd part2/phonebook
npm run dev
```

The API is available at `http://localhost:3001/persons`.

Run `npm run build` in the Phonebook directory to verify the frontend build.

## Countries

```powershell
cd part2/countries
npm install
npm run dev
```

Run `npm run build` to verify the production build. This app retrieves country data from the University of Helsinki REST Countries API and current weather from Open-Meteo. Open-Meteo is used without an API key for this educational, non-commercial exercise; its data is provided under CC BY 4.0, so keep the weather attribution visible in the app.

## Submission notes

Do not submit Part 2 until all exercises you intend to submit are complete and all three applications have been tested. The Part 2 submission is made once in the course submission system.
