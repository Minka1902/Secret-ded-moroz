# Secret Ded Moroz

Sign in with Google → see who you're giving a gift to.

## How it works

- The page uses Google's sign-in button, which hands it a signed ID token. It sends the token to `POST /api/assignment`.
- The server checks the token with Google, takes the verified email, and looks it up in `PARTICIPANTS`. It returns only that person's match.
- The draw is computed from `DRAW_SEED` alone, so there's no database. Nobody gets themselves, everyone gives exactly one gift and gets exactly one, and every valid arrangement is equally likely.
- The same seed and names always give the same draw. Fixing an email doesn't change the draw; adding or removing a name does.

## Environment variables

| Name | Value |
| --- | --- |
| `GOOGLE_CLIENT_ID` | OAuth client ID (Web application) |
| `DRAW_SEED` | Any long random string. Change it to redraw. |
| `PARTICIPANTS` | `Michael=michael@gmail.com,Amit=amit@gmail.com,...` A name can appear twice to allow two accounts. |

## Google client ID

In Google Cloud Console, go to APIs & Services → Credentials → Create credentials → OAuth client ID → Web application.

- **Authorized JavaScript origins:** `https://<your-app>.onrender.com` and `http://localhost:5173`
- **Redirect URIs:** none needed

## Render

Create a Web Service with:

- **Build:** `npm ci && npm run build`
- **Start:** `npm start`
- **Env:** the variables above

`GOOGLE_CLIENT_ID` is used at build time too, so redeploy after changing it.

## Local

```bash
cp .env.example .env   # fill in
npm install
npm run dev:server     # API on :3000
npm run dev            # app on :5173
```
