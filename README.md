# HACKIT 5.0

Single-page React/Vite website and Express/MySQL registration API with a Kollywood cinema premiere style. It uses the supplied Tamil film collage as the continuous, darkened backdrop. The three organiser marks were cropped from the supplied club logo reference PDF; the original materials remain untouched.

## Run the frontend

From the project root:

```powershell
npm install
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## Configure the registration API

Install MySQL and run `backend/schema.sql` to create the database, application user, and tables. Then make a local environment file:

```powershell
Copy-Item backend/.env.example backend/.env
```

Edit `backend/.env` with the database credentials you created. Start the API in another terminal:

```powershell
npm --prefix backend install
npm run server
```

The API listens on port 3001. The Vite config already proxies `/api` requests to it. For production with a separate API host, configure a same-origin reverse proxy or update the Vite proxy and frontend deployment setup. The form reports service/database errors and never shows a false success. The optional `TEAM_MEMBER_LIMIT` variable can be set after organisers confirm the team size; no default limit is enforced.

## Event details to confirm

The supplied materials do not establish HackIT 5.0’s exact date, registration opening, fee, rules, team-size limit, tracks, schedule, specific venue, certificates, contact details or social accounts; the site marks these as to be announced. Sponsor names and contributions are historical HackIT 4.0 references pending confirmation, and are not prize amounts.
