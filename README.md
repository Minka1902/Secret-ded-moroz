# Secret Ded Moroz

Sign in with Google → see who you're giving a gift to.

## How the draw works

- The migration fills `participants` with the 9 names and runs `draw()` once, giving everyone a receiver.
- `draw()` shuffles until nobody has themselves. Every person gives exactly one gift and gets exactly one, and every valid arrangement is equally likely.
- The table has RLS on and no policies, so the browser can't read it. The app talks to it only through two functions:
  - `get_state()`: your own match, plus every name with a claimed yes/no (it never shows who claimed a name)
  - `claim_name(name)`: links a name to your Google account. One name per account, one account per name, and it can't be changed.

## Setup

1. **Supabase project:** create one at supabase.com. In the **SQL Editor**, run `supabase/migrations/20261219000000_secret_ded_moroz.sql`.
2. **Google OAuth:**
   - In Google Cloud Console, go to APIs & Services → Credentials and create an OAuth client ID (type: Web application).
   - Authorized redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`
   - In Supabase, open Authentication → Sign In / Providers → Google, turn it on, and paste the client ID and secret.
3. **Redirect URLs:** in Supabase, go to Authentication → URL Configuration. Set **Site URL** to your deployed URL. Add `http://localhost:5173` under **Redirect URLs**.
4. **Env:** copy `.env.example` to `.env` and fill it in from Project Settings → API (the publishable or anon key; never the service_role key).
5. **Run:** `npm install && npm run dev`
6. **Deploy:** `npm run build` and host `dist/` on Vercel, Netlify or another static host. Set the same two env vars there.

## Admin (SQL Editor)

```sql
-- see everything (spoilers)
select * from participants;

-- reshuffle everyone (claimed names stay linked)
select draw();

-- free a name someone claimed by mistake
update participants set user_id = null where name = 'Noah';

-- full reset
update participants set user_id = null; select draw();
```
