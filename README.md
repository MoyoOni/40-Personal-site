# Moyo ONI: personal site

Hand-coded HTML, CSS and JavaScript. No build step: edit a file, push, and GitHub Pages publishes it.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: intro, about, skills, projects, contact |
| `portfolio.html` | Projects |
| `ecommerce.html` | The Nigerian e-commerce platform, with early-access signup |
| `achievements.html` | Journey timeline and milestones |
| `artwork.html` | Creative work and gallery |
| `writing.html` | List of writing; each post is its own page (e.g. `tell-him.html`) |
| `manifesto.html` | The Ifá-Omolúàbí Manifesto |
| `heritage.html` | Yoruba proverbs, Ifá-STEAM ideas, diaspora resources |
| `work-with-me.html` | Consulting, speaking and media |
| `cv.html` | Capability-based CV ("Download as PDF" uses the browser's print) |

Shared styles are in `style.css`, shared behaviour (menu, dark mode, forms, filters) in `script.js`.

## Things to fill in

Search the HTML for `PLACEHOLDER` to find spots waiting for your details
(proverbs, diaspora links, talks and press, CV numbers, e-commerce roadmap).

### Newsletter and early-access forms

Until you connect a form service, both forms open an email to you with the signup.
To collect signups automatically, create a free form on a service such as Formspree
or Buttondown, then paste its URL into `SITE.newsletterEndpoint` / `SITE.earlyAccessEndpoint`
at the top of `script.js`.

### Adding a new post

1. Copy `tell-him.html` to `my-new-post.html` and replace the letter with your text.
2. In `writing.html`, copy a `post-card` block to the top of the list and update it.

## Custom domain: www.ilu40.com

The site currently runs at https://moyooni.github.io/40-Personal-site/.
When you've bought `ilu40.com`:

1. Add a file named `CNAME` at the root of the repo containing just `www.ilu40.com`.
2. Replace `https://moyooni.github.io/40-Personal-site/` with `https://www.ilu40.com/` in the `<head>` of every page (canonical and link-preview URLs).
3. Add these records at your registrar:

| Type | Name / Host | Value |
| --- | --- | --- |
| CNAME | `www` | `moyooni.github.io` |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA (optional) | `@` | `2606:50c0:8000::153` |
| AAAA (optional) | `@` | `2606:50c0:8001::153` |
| AAAA (optional) | `@` | `2606:50c0:8002::153` |
| AAAA (optional) | `@` | `2606:50c0:8003::153` |

Then in the repo go to **Settings → Pages**, check the custom domain shows `www.ilu40.com`,
wait for the DNS check to pass, and tick **Enforce HTTPS**. DNS can take up to 24–48 hours.
