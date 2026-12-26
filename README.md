# URL Shortener

Turns a long link into a short one and redirects visitors to the original page. Built with Node.js, Express, MongoDB and EJS.

## Features

- Short links with a random 6-character id
- Accepts only `http` and `https` links
- Sign up and log in with hashed passwords and sessions

## Run it

You need Node.js 22+ and MongoDB.

```bash
git clone https://github.com/anuptiwari7033/urlshortner.git
cd urlshortner
cp .env.example .env      # then fill in the values
npm install
npm run dev               # http://localhost:5000
```

| Variable | Purpose |
|---|---|
| `PORT` | Server port, 5000 by default |
| `MONGO_URI` | MongoDB connection string |
| `SESSION_SECRET` | Long random string that signs sessions |
| `BASE_URL` | Public address used in short links (optional) |

## Routes

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | Form to shorten a link |
| POST | `/api/shorten` | Create a short link (`longUrl`) |
| GET | `/:shortId` | Redirect to the original link |
| GET, POST | `/signup`, `/login` | Accounts |

## Structure

```
config/       database connection
controllers/  link and account logic
models/       Url and User
routes/  views/
```

## Next steps

- Link each short URL to its owner, with a page to manage them
- Count clicks
- Rate-limit link creation and logins
