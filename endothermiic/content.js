/* =====================================================================
   CONTENT.JS — the one file you edit to change your site's text.
   Name, email and nav live in SITE. Essays live in POSTS. Work lives in
   PROJECTS. Add a new one by copying an entry and changing the words.
   Write bodies in plain text:  blank line = new paragraph
     ## Heading     > quote     - list item     **bold**  *italic*
     [link text](https://example.com)     ![caption](photos/file.jpg)
     ~~~ on its own line starts and ends a code block
   ===================================================================== */

const SITE = {
  name: "Christina Pizzonia",
  initials: "🧠",                 // shown in the little logo box (initials or an emoji)
  email: "pizzonia.christina@gmail.com",
  city: "toronto",
  year: "2027",                    // footer year; delete this line to use the current year automatically
  role: "Electrical Engineer",    // used in the browser tab title
  cta: "Let's yap",              // black button in the nav bar
  footerCta: "say hi",            // big link in the footer
  tagline: "electrical engineer at the intersection of engineering & neuroscience",
  // Add a page to the nav by adding a line: ["Label", "file.html"]
  nav: [["About", "about.html"], ["Projects", "projects.html"], ["Writing", "writing.html"]],
  social: [["GitHub", "https://github.com/endothermiic"], ["LinkedIn", "https://www.linkedin.com/in/christina-pizzonia/"], ["Email", "mailto:pizzonia.christina@gmail.com"]]
};

const POSTS = [
//   {
//     slug: "how-to-write-here",          // used in the link: post.html#how-to-write-here (letters, numbers, dashes)
//     title: "[Essay title one]",
//     date: "2026-12-01",                 // year-month-day
//     tags: ["neural", "notes"],
//     excerpt: "[One or two sentences that make someone want to read it.]",
//     body: `
// [Open with a line that pulls the reader in.] Write in plain paragraphs and leave a blank line between them.

// ## A heading looks like this

// You can use **bold**, *italic* and [links](https://example.com).

// > A pull quote, or a line you want to stand out.

// - a list item
// - another one

// ~~~
// // a code block: Verilog, Python, anything
// always @(posedge clk) q <= d;
// ~~~

// [Finish with where the idea goes next.]
// `
//   },
  {
    slug: "second-post",
    title: "To the fools who dream",
    date: "2026-04",
    tags: ["dreams"],
    excerpt: "There exists an irremovable tension between our dreams and the reality of the world we live in",
    body: `
*“It’s conflict and it’s compromise, and it’s just... it’s new every time. It’s brand new every night. It’s very, very exciting!”*

	– Sebastian Wilder, on jazz

La La Land (2016) is a film that explores the relationship that develops between Amelia “Mia” Dolan and Sebastian “Seb” Wilder as they navigate the cruel, unforgiving world of show business. Mia is an aspiring actress, hoping for her big break, while Sebastian is a struggling pianist, set on opening his own jazz club, “Chicken on a Stick.” Their dreams could not be more different, and yet two of them find themselves captivated by one another’s passion for their work; their commitment to their dreams. After several serendipitous encounters, Mia and Sebastian embark on a whirlwind summer of romance through the city of Los Angeles–and eventually move in together. Seb commits to performing at the club more regularly; Mia begins work on her own one-woman play, “So Long Boulder City,” and designs a logo for Sebastian’s future club, which she insists he call “Seb’s.”  

Tensions arise when the two of them are forced to reconcile their idealistic perception of Los Angeles as the place where dreams come true, with the harsh reality of trying to make a living with their work. Sebastian joins a new jazz fusion group solely for the promise of a steady income, despite hating the style of music they play. Engrossed in his new role and its accompanying financial success, Sebastian misses the debut of Mia’s play, which flops. Feeling alienated by the city that once promised her so much, and abandoned by the one person who truly believed in her, Mia returns to her childhood home in Boulder City.  

Later on, Seb receives a call from one of the few who had attended Mia’s performance, inviting Mia to  audition for a new film. Without hesitation, Seb returns to Mia’s family home and encourages her to come back to ‘la-la land’ and take the audition–to return not only to Los Angeles as a city, but to the hopeless optimism it had originally represented to them both. Mia accepts  the offer, and following the audition, the two admit they’ll always love one another regardless of the uncertainty of their futures.

When Mia and Sebastian meet again, 5 years later, it’s in a jazz club, with Sebastian at the piano, and Mia in the audience with her new husband. They aren’t the same people; they’ve found each other again, by chance (much in the same way they met), but they’ve been irreversibly changed by the paths they chose to follow. Mia is now married, with a daughter, having realized her dream of becoming a successful actress. Sebastian is now the owner of the very club they find themselves in, Seb’s, which exclusively plays the traditional jazz he loved so dearly.

And yet when they see each other, in that club, the recognition is immediate. Sebastian plays the song he had first written all those years ago, the song that had caught Mia’s attention when they first met. No words are exchanged, but you know they are both thinking about their lives five years before, having been whisked away to that time, that place, that summer.

Thus begins the epilogue.  A dreamlike, 8 minute montage of the life they could have shared had they chosen differently. Sebastian not joining the fusion band. “So Long Boulder City” being a huge success, launching Mia’s career in Paris. Sebastian following her there, playing in a French club. Snippets from their future married life on video. Their daughter growing up. The two of them leaving their daughter at home to visit a jazz club together, very much in love.

When the song ends, and Mia turns to leave, they share one last look of mutual understanding. They realize that while things didn’t work out between them, they worked out for them. They were only in each others’ lives for a season, they needed each other, and yet they changed the trajectories of one another’s lives. If not for Sebastian, Mia would never have written her one-woman play and returned for that audition, and if not for Mia, Sebastian would never have had the confidence to quit the job he hated and open Seb’s. That last stare captures all that never came to be; a goodbye and a thank-you; a reminder that not all things need to last forever for them to have been meaningful.

Mia and Sebastian willingly chose to let one another go to follow the diverging paths life had set in store for them–that would never have been achievable if they were still together, at least not in the same way. It is impossible to say with certainty whether a small part of them wishes they had chosen differently–we only know that the path where they ended up together is one they didn’t choose.

The ending is a reminder that there exists an irremovable tension between our dreams and the reality of the world we live in; that the pursuit of one’s dreams must often require compromising on something else–in this case, it was their relationship–but can ultimately lead to some very exciting things. And in that way, the pursuit of one's dreams is no different than jazz.

`
  },
  {
    slug: "third-post",
    title: "Dogs Rally for Justice",
    date: "2026-01",
    tags: ["satire"],
    excerpt: "The cats have completely taken over the mainstream media!",
    body: `
TORONTAIL, ONTERRIERO—Dogs of all ages have taken to Kings Farm to make their barks heard to the Government of Onterriero (for those that failed civics, the government is led by pigs, and consists of 124 Members of Porcine Parliament, or MPPs). 

The dogs are currently protesting to enshrine their God (Dog?) given right to be able to chase cats. With cats quickly gaining popularity due to their overwhelming cuteness, dogs across the city are worried that their position as “a pig’s best friend” is in jeopardy, and the widespread preference for cats will end their cat-chasing fun.  

“It’s genuinely howl-i-fying,” one German Shepherd admitted. “The cats have completely taken over the mainstream media, and I can only get my information from Dog News now.” While it is a scientific fact that cats have become more popular on Reddit (see r/OneOrangeBraincell, r/Cats) and Instagram (see @kittyexplains for hundreds of “Explained by Cats” reels), there is no evidence of any anti-dog bias on these platforms. 

It should be noted that last year, dogs and cats briefly reunited under a pig named Donald’s offhand claim “they're eating the dogs, they're eating the cats,” which led members of both cat and dog communities alike to fear for their lives. However, this unity was short-lived, as dogs quickly became obsessed with the “rise” of cats and worried about preserving their own superiority over them. 

At this point, it remains unclear whether or not dogs will be able to continue their cat chasing antics into the future, although given the current MPPs inability to pass any legislation that benefits their constituents, it seems unlikely the dogs will have their way. 

`
  }
];

const PROJECTS = [
  {
    slug: "neural-thesis",
    title: "[Project one]",
    year: "2026",
    role: "[Your role]",
    tags: ["neural", "python"],
    color: "a",                         // placeholder colour if no cover image: a (mint), b (blue), c (orange)
    cover: "",                          // e.g. "photos/thesis-cover.jpg"
    summary: "[One sentence on what it is.]",
    links: [["Repo", "https://github.com/"]],
    images: [],                         // e.g. [{src:"photos/bench.jpg", caption:"Setup on the bench"}]
    body: `
[What the project is, and the question behind it.]

## What I built

[The approach, the tools, the interesting problem.]

## What I learned

[One honest paragraph.]
`
  },
  {
    slug: "rtl-block",
    title: "[Project two]",
    year: "2025",
    role: "[Your role]",
    tags: ["verilog", "rtl"],
    color: "b",
    cover: "",
    summary: "[One sentence on what it is.]",
    links: [],
    images: [],
    body: `
[Describe the project here.]
`
  },
  {
    slug: "deep-learning-lab",
    title: "[Project three]",
    year: "2024",
    role: "[Your role]",
    tags: ["deep learning", "python"],
    color: "c",
    cover: "",
    summary: "[One sentence on what it is.]",
    links: [],
    images: [],
    body: `
[Describe the project here.]
`
  }
];
