# Cloud sync and accounts

Lern Deutsch is a static GitHub Pages app. Accounts and cross-device progress
sync use Supabase Auth and a single Postgres table protected by row level
security, so no custom server is needed.

## What syncs

When a learner is signed in, these parts of `ProgressState` sync:

- Exercise scores, attempts, and saved answers
- Flashcard progress and spaced vocabulary review schedules
- Favourites, difficult words, and personal lesson notes
- Streak, daily activity, daily goal, and placement result

Progress still saves locally. If cloud sync is not configured or the network
is offline, the app works in local-only mode.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open SQL Editor and run `supabase/schema.sql`.
3. Open Authentication > Providers and enable Email. You can leave email
   confirmation on or off for your project.
4. Open Authentication > URL Configuration and add the redirect URLs for the
   app:
   - `http://localhost:3000/account`
   - `https://<your-github-username>.github.io/Lern-Deutsch/account`
5. Copy the project URL and the public publishable key from Project Settings >
   API. Never put the service role key in the app or in `NEXT_PUBLIC_*`
   variables.

## Google sign-in setup

The account page supports Google OAuth through Supabase. The Google client
secret stays in Supabase and is never added to app environment variables.

1. In Supabase, open **Authentication > Providers > Google** and enable it.
2. Copy the **Callback URL** shown in that provider screen. It looks like:

   ```text
   https://<project-ref>.supabase.co/auth/v1/callback
   ```

3. Open the [Google Cloud Console](https://console.cloud.google.com/), create or
   select a project, and open **APIs & Services > OAuth consent screen**.
4. Choose **External**, fill in the app name and support email, and keep the
   scopes `openid`, `email`, and `profile`. Add test users while the app is in
   testing mode.
5. Open **Credentials > Create credentials > OAuth client ID > Web
   application**.
6. Add these **Authorized JavaScript origins**:

   ```text
   https://uzomaolive.github.io
   http://localhost:3000
   ```

7. Add this **Authorized redirect URI** (the exact callback URL from step 2):

   ```text
   https://<project-ref>.supabase.co/auth/v1/callback
   ```

8. Copy the Google **Client ID** and **Client Secret** into the Supabase Google
   provider settings and save.
9. Confirm the app `/account` URLs are still in Supabase **Authentication > URL
   Configuration**.

The Account page will then show **Continue with Google** above the email form.
Supabase creates the user on first Google sign-in and syncs progress the same
way as email accounts.

## Local environment

Add these to `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key
```

Older Supabase projects can use `NEXT_PUBLIC_SUPABASE_ANON_KEY` instead of
`NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.

## GitHub Pages deployment

In the GitHub repository, open Settings > Secrets and variables > Actions >
Variables and add:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

The deploy workflow passes these values into `npm run build`. They are public
client configuration values, not secrets. The publishable key is safe in the
browser because every row in `user_progress` is restricted by RLS to the
signed-in user.

## How sync works

- Signed-out progress stays under the existing `lern-deutsch:progress:v1`
  browser key.
- The first time a learner signs in on a browser, any existing guest progress
  on that browser is merged with the account.
- Signed-in progress is cached under a per-account browser key for offline use
  and uploaded to Supabase after changes with a short debounce.
- The app pulls newer cloud progress when the tab becomes active, when the
  network returns, on sign-in, and every 60 seconds while open.
- Conflicting exercise results keep the higher score and attempt count. Sets
  like favourites and seen cards are combined. Review schedules keep the more
  recent review date. Notes prefer the newer cloud value during a pull merge.
- Switching accounts switches to that account's cache. Guest progress is not
  shown while signed in.

## Security notes

- Row level security policies check `auth.uid() = user_id` for select, insert,
  update, and delete.
- The client never stores a Supabase service role key.
- Passwords are handled by Supabase Auth and are never sent to or stored by
  Lern Deutsch code.
- The table has a 1 MB state size guard.
- Supabase stores the browser session so sign-in survives reloads. Sign out on
  shared devices.
- Deleting a user through Supabase Auth cascades and removes their progress row.
  The RLS policies also allow a future "delete cloud progress" action to remove
  only the signed-in learner's row.
