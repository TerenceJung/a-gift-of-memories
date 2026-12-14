# A Gift of Memories: website

A plain static site: five HTML pages, one stylesheet (`styles.css`) and one small script (`site.js`).
There is no build step. Open `index.html` in a browser to preview it.

## Filling in placeholders
Search every `.html` file for `TBD`. Each yellow `[TBD: …]` label on the page has an HTML comment beside it
saying what goes there.

## Adding a research post
In `research.html` (and on the home page if you want it featured), copy one `<article class="post"> … </article>`
block, paste it below, then change the title, author, summary and Instagram link.

## Adding photos
Make an `images` folder, then replace a placeholder box such as
`<div class="ph"><span class="tbd">[TBD: sample portrait]</span></div>` with
`<img class="ph" src="images/portrait-1.jpg" alt="Describe the photo">`.
Only use photos the residents (or their families) have agreed to share.

## Contact form
The form needs no server: it opens the visitor's email app with the message filled in, addressed to the email
in `contact.html`. To receive form messages directly instead, host on Netlify and add `name="contact"` and
`data-netlify="true"` to the `<form>` tag, then remove `data-mail-form`.
