# Visual AI Lab website: maintenance guide

A plain static site. **No build step, no framework.** Every piece of content lives in one small
file inside `data/`. You almost never need to touch HTML, CSS, or JavaScript.

## What to edit

| I want to…                         | Edit this file       |
|------------------------------------|----------------------|
| Add a news item                    | `data/news.js`       |
| Add a paper                        | `data/research.js`   |
| Add a dataset or benchmark         | `data/datasets.js`   |
| Add / update a student or alumnus  | `data/people.js`     |
| Add a course                       | `data/teaching.js`   |
| Change tagline, bio, emails, Join text | `data/lab.js`    |

Each data file starts with a comment explaining its fields. The pattern is always the same:
**copy an existing block, paste it at the top, change the text.** Mind the commas: every block
ends with `},` except the last one in the list.

Text fields accept `[link text](https://url)`, `**bold**`, and `*italic*`.

### Examples

News (top of `data/news.js`). Tags with their own color: Paper, Award, Internship, Alumni, Talk, Event, Service; any other word also works:
```js
{ tag: "Paper", text: "1 paper accepted to CVPR 2027", items: ["Your Paper Title"] },
{ tag: "Award", date: "Dec 2026", text: "**Name** received the *Award Name*." },
{ tag: "Internship", text: "**Name** will intern at *Company* this summer." },
```

Paper (top of `data/research.js`):
```js
{ title: "Your Paper Title", venue: "CVPR", year: 2027,
  authors: "First Author*, Second Author, Yu-Wing Tai",
  summary: "One sentence on what is new and why it matters.",
  image: "research/yourpaper.jpg",
  paper: "https://arxiv.org/abs/XXXX.XXXXX", project: "https://...", code: "owner/repo" },
```
If the paper has a YouTube link in `video`, it is automatically eligible for the home-page video banner (add `banner: false` to exclude it).

Person with topics and bio (`data/people.js`): add `topics: ["3D vision", "Diffusion models"]` and/or `bio: "A few sentences."`. Students can also add `services`, `awards` and `news`. Each one gets its own expandable link under the name; if a field is missing, no link is shown. See the comment at the top of `data/people.js` for the formats.

Person graduating (`data/people.js`): add `alumni: true` and `now: "Where you are now"` to your block.

## Dataset & Benchmark page
Each entry in `data/datasets.js` becomes a card like a paper, with a thumbnail, key numbers, links (paper, project,
code, dataset) and expandable sections (What is inside, Key findings, Leaderboard, BibTeX; a Figures section is also available). Copy the
IDEAL-Bench block to start a new one; the comment at the top of the file lists the section types. Put images in
`datasets/<name>/` (for example `datasets/ideal-bench/thumb.jpg`). A section you leave out is simply not shown.

## Profile photos
Save a photo as `images/people/firstname-lastname.jpg` (lowercase, e.g. `junwei-zhou.jpg`) and it appears
automatically, for current members and alumni. Square-ish, at least 200 px, under 200 KB. If there is no file,
the person's initials are shown. For a different file name, add `photo: "images/people/other.png"` to the entry.

## Home-page video banner
The home page opens with the lab name resolving out of noise, then fades into a random research video and
cycles to another random one each time a video ends. The videos are the YouTube links (`video:`) in
`data/research.js`, so adding a paper with a YouTube link adds it to the rotation. Visitors with
reduced-motion or data-saver settings see only the still banner.
**YouTube will not play embedded videos from a page opened by double-clicking `index.html` (a `file://` address).**
To test the banner, run `python3 -m http.server` in this folder and open http://localhost:8000, or test on the published site.
Videos start muted; visitors can click **Unmute** under the caption. The whole video frame is always shown (never cropped), and the tagline fades out while a video plays.
If a browser blocks autoplay, the banner shows a **Play** button; open the browser console (F12) to see `[hero-video]` messages.

## Images and videos
- Put paper thumbnails in `research/`, course images in `teaching/`.
- Thumbnails: 4:3, about 800 px wide, under 300 KB (JPG/PNG/GIF). A missing image shows a placeholder.
- For a looping teaser use `teaser: "research/foo.mp4"` (short, under 5 MB). It must be **H.264** video or some browsers will not play it (phone and screen-recorder files are often H.265/HEVC). Convert with:
  `ffmpeg -i input.mov -c:v libx264 -pix_fmt yuv420p -vf "scale=800:-2" -an -movflags +faststart research/foo.mp4`
  If a browser blocks autoplay, the video shows play controls instead.

## Preview before publishing
Double-click `index.html` to open it, or run `python3 -m http.server` in this folder and visit
http://localhost:8000. If something looks broken, open the browser console (F12). A typo in a data
file (missing comma or quote) shows up there with a line number.

## Publishing
Commit and push the folder to the lab's GitHub repository (GitHub Pages serves it as is), or upload
the files to any static host. Keep the folder layout: `index.html` at the top, next to `css/`, `js/`,
`data/`, `research/`, `teaching/`, `images/`, and `CV_YuWingTAI.pdf`.

## Rules of thumb
- One person reviews each change before it goes live (a pull request works well).
- Ask before listing a student: names, photos, and personal links should be opt-in.
- Do not delete old news or people unless asked. Older items collapse automatically.

## File map
```
index.html research.html datasets.html people.html teaching.html join.html   page shells (no content)
news.html  research-only.html  team-only.html  teaching-only.html  bio-only.html                   embeddable single-topic pages (no header/footer)
                                                                 ?limit=10 shows the newest 10; research-only also takes ?filter=0
data/       lab.js news.js research.js datasets.js people.js teaching.js    ALL the content
css/style.css                                                   look and feel
js/site.js                                                      header, footer, page rendering
js/hero.js                                                      the home-page hero animation
```
