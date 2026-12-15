# HYPER UNCOPYLOCKED
Static multi-page site (HTML/CSS/JS, no build step).

## Deploy
1. Create a GitHub repo and upload everything in this folder (or `git init && git add . && git commit && git push`).
2. On vercel.com: **Add New → Project → import the repo**. Framework preset: **Other**. No build command, output directory empty. Deploy.

## Edit
Everything editable is in `js/config.js`: Discord invite, ticket link, stats, products, categories, team members.
Replace `assets/pets-rng-upd5.svg` with your real image and update the `image` path.
Cart is saved in the browser (localStorage). No payments happen on the site: checkout sends buyers to the Discord ticket channel.
