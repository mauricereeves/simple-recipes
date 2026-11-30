# Editing recipes with Keystatic

Recipes are stored as one YAML file per recipe in `src/content/recipes/`.
The file name is the recipe's URL: `src/content/recipes/shakshuka.yaml` → `/recipe/shakshuka`.
You can edit them with the Keystatic editor (a web form) instead of by hand.

## Editing locally

```sh
npm run dev
```

Open <http://localhost:4321/keystatic>. Saving writes the YAML file straight to
disk; commit and push it like any other change.

## Editing online (from any device)

Open `https://<your-site>/keystatic`, sign in with GitHub, and edit. Saving
commits the change to `main` on GitHub, and Netlify rebuilds the site
automatically (usually live within a minute or two).

### One-time setup

Online editing needs a GitHub App so Keystatic can commit on your behalf.
Keystatic creates it for you:

1. Run the dev server in GitHub mode:

   ```sh
   PUBLIC_KEYSTATIC_GITHUB=true npm run dev
   ```

2. Open <http://localhost:4321/keystatic> and follow the prompts to create the
   GitHub App. Give it a name and install it on **only** the
   `mauricereeves/simple-recipes` repository.
3. Keystatic writes four values to `.env` (git-ignored, never commit it):
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`,
   `KEYSTATIC_SECRET`, `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
4. In Netlify → **Site configuration → Environment variables**, add those same
   four variables with the values from `.env`.
5. In the GitHub App's settings (GitHub → Settings → Developer settings →
   GitHub Apps → your app), add a **Callback URL**:
   `https://<your-site>/api/keystatic/github/oauth/callback`
6. Trigger a redeploy in Netlify so it picks up the variables.

## Checking content

```sh
npm run check:content
```

Loads every recipe through the editor's schema; `npm run build` validates them
against the site's schema (`src/content.config.ts`).

## Adding a field

Add it in three places so they stay in sync:

1. `src/types/Recipe.ts`: the TypeScript type
2. `src/content.config.ts`: the site's validation schema
3. `keystatic.config.ts`: the editor form

Measurement units are defined once (`MEASUREMENT_UNITS` in
`src/types/Recipe.ts`) and shared by all three.
