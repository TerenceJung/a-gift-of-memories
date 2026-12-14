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

## The photo carousel (home page)
The spinning photos are in `index.html`, inside `<ul class="carousel-ring">`. Each `<li class="carousel-item">` is one person.
- **Add a photo:** upload the image to the repository (for example `person1.jpg`). Then replace the
  `<span class="carousel-photo">...</span>` contents with `<img src="person1.jpg" alt="Photo of NAME">`.
- **Change the name:** edit `[TBD name]` in that same block.
- **The bio:** photo 1 links to `about.html#person-1`, photo 2 to `#person-2`, and so on. Write each bio in the matching card on `about.html`.
- **Add or remove people:** copy or delete a whole `<li class="carousel-item">` block and its matching bio card on `about.html`. The carousel spaces them out automatically.

**Update:** the photo carousel is now the "photo orbit" at the top of the home page (`<ul class="orbit-list">` in `index.html`).
Each `<li class="orbit-item">` is one photo, linked to bio cards `#person-1` through `#person-8` on `about.html`.
To add a photo, replace that item's `<span class="orbit-ph">...</span>` with `<img src="person1.jpg" alt="Photo of NAME">`.
Landscape (sideways) photos look best.

**Update 2:** the home page now opens with a golden-hour scene and 12 photos orbiting a glowing ring
(photos link to bio cards `#person-1` to `#person-12` on `about.html`).
- **Real background photo:** add a landscape photo named `hero-bg.jpg` (wide, at least 1600px across) to the repository. It automatically covers the drawn scene.
- **Photos on the ring:** in `index.html`, replace an item's `<span class="orbit-ph" aria-hidden="true"></span>` with `<img src="person1.jpg" alt="Photo of NAME">`, and replace `[TBD name]` in the line under it.
