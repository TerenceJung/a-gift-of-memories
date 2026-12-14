# A Gift of Memories website

A plain static site (HTML, CSS and a little JavaScript). There's no build step, so just open `index.html` in a browser to view it.

## Files
- `index.html`: Home
- `how-it-works.html`: the 4 steps, sample placeholders, locations and cost
- `research.html`: research post cards
- `about.html`: mission and team
- `contact.html`: email link and contact form
- `style.css`: all styling (the colors are at the top)
- `main.js`: mobile menu and contact form

## Filling in placeholders
Search all files for `TBD`. Every placeholder is marked `[TBD ...]` and has an HTML `<!-- TODO -->` comment next to it.
Your Instagram handle appears in the footer of all 5 pages and also on the Research and Contact pages.

## Adding a research post
In `research.html`, copy one whole `<article class="post-card"> ... </article>` block,
paste it right below the "POST CARD" comment, and edit the title, author, summary, tags and link.
Delete the "Coming soon" card once you have a second post.

## The contact form
There's no server. Pressing the button opens the visitor's own email app with the message already filled in
and addressed to eternalecho456@gmail.com.
If you later want messages to arrive without opening an email app, host on Netlify and add `data-netlify="true"`
to the `<form>` tag (Netlify Forms, free tier). Or use a form service such as Formspree.

## Deploying for free

### Option A: Netlify Drop (fastest, about 1 minute)
1. Go to https://app.netlify.com/drop and sign in.
2. Drag the whole `a-gift-of-memories` folder onto the page.
3. You get a live link right away. You can rename it under Site settings → Change site name.

### Option B: GitHub Pages
1. Create a new public repository on GitHub, for example `a-gift-of-memories`.
2. Upload every file in this folder to it (all files sit at the top level, with no subfolders). Use "Add file → Upload files" and drag them in.
3. Go to Settings → Pages → Build and deployment. Set Source to "Deploy from a branch", choose Branch `main` and folder `/ (root)`, then click Save.
4. After about a minute the site is live at `https://YOUR-USERNAME.github.io/a-gift-of-memories/`.

## Survey (Research page)
The Research page has a "Take our survey" section with your Google Form built in, plus a button that
opens it in a new tab. To change the form, replace the two `docs.google.com/forms/...` links in
`research.html`: the button uses the link ending in `/viewform`, the embedded box the one ending in
`/viewform?embedded=true`. If the box is too short or too tall for your form, change both `1300` numbers on the `<iframe>` line
in `research.html` (phones use the `1600px` value in `style.css`).
