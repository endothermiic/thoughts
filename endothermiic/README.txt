YOUR SITE — HOW IT WORKS
========================
Keep ALL files in this folder together. Open index.html in a browser to preview.

1. CHANGE YOUR NAME, EMAIL, NAV  ->  open content.js, edit SITE at the top.
   Your name appears everywhere automatically.

2. ADD AN ESSAY  ->  content.js, copy one entry in POSTS, change slug/title/date/body.
   Newest date shows first. It appears in:
     writing.html            (scroll through every essay in one long page)
     writing.html?view=list  (a plain list)
     post.html#your-slug     (a single essay with its own link)

3. ADD A PROJECT  ->  content.js, copy one entry in PROJECTS.
   Add photos: put image files in the photos folder, then set
     cover: "photos/yourfile.jpg"
     images: [{src:"photos/bench.jpg", caption:"Setup on the bench"}]

4. WRITING SYNTAX (inside the backtick strings)
     blank line = new paragraph      ## Heading      > quote
     - list item      **bold**   *italic*   [text](https://link)
     ![caption](photos/yourfile.jpg)
     ~~~  on its own line starts and ends a code block

5. ADD A NEW PAGE (talks, music, anything)
     - copy page-template.html, rename it, edit the text
     - add ["Talks","talks.html"] to SITE.nav in content.js

6. RECOLOUR  ->  the variables at the top of style.css.

7. PUT IT ONLINE  ->  drag this folder onto Netlify Drop, or push it to GitHub Pages.
   Everything is plain files, so no build step is needed.

Tip: avoid typing ${ inside a body string, and write a backtick as \`
Older design experiments are in the old-versions folder.
