# Scan2Plan website

Plain HTML, CSS and JavaScript. No build step, no framework, no server code. Edit a file, save it, and that is the site.

## What is here

| Where | What |
|---|---|
| `index.html`, and an `index.html` in each page's folder | The 73 pages, one file for each address: `/faq/` is `faq/index.html`. 33 of them are podcast episodes. Each file holds only its own words, the menu, the footer and the pop-ups it uses |
| `404.html` | Opens the nearest page for an unknown address, with one line that says so |
| `projects/`, `discovery/`, `scan2plan-terms-conditions/` and seven more folders like them | 22 small forwarding pages for old and short addresses, listed below |
| `vercel.json` | The host's settings on Vercel: the slash, the forwarding, the headers and the storage time |
| `css/site.css` | The whole design, shared by every page. `css/no-scripts.css` is used only when scripts are off |
| `js/` | Small scripts. `site.js` and `old-addresses.js` are on every page; the others serve the pages they are named after |
| `hero/` | The Home animation, with its own copies of three.js and GSAP in `hero/lib/` |
| `fonts/` | Roboto, Roboto Mono and Libre Baskerville, with their licences |
| `img/` | Pictures and five silent films. `-phone` films are smaller copies for phones; the still shown before a film starts is the `-poster.webp` beside it |
| `sitemap.xml`, `robots.txt`, `.well-known/security.txt` | For search engines and security researchers |

To look at it on your own computer, run `python3 -m http.server` in this folder and open `http://localhost:8000`. Opening a file by double-clicking does not work, because the links start at the top of the site.

## How to change things

### The menu or the footer

The same menu and footer are written into 74 files: the 73 pages and `404.html`. Change them all at once with find and replace:

1. Open this folder in an editor that can search every file, such as Visual Studio Code (Edit, then Replace in Files).
2. Limit the search to `*.html`.
3. Find only the part from `href` to the end of the link, for example `href="/about/">About</a>`. The start of a menu link differs between pages, because the current section is marked with `class="on"`.
4. Look through the results. The editor should list 74 files. Fewer means that some pages would be missed; the same link can also appear in a page's own words.
5. Replace all.

The menu is between `<nav id="topnav">` and `</nav>`. The footer is between `<footer class="fk">` and `</footer>`.

### The words on a page

Edit that page's `index.html`. If its title or description changes, change it in every place near the top of the file: `<title>`, `description`, the `og:` and `twitter:` lines, and the block that starts with `application/ld+json`. On the FAQ, each answer is also in that block, and the two must say the same thing.

### A new page

Copy the folder of a similar page, change its words and every address near the top, then add the address to `sitemap.xml`. Give it one `<h1>`.

### A page that moves

Copy one of the folders in `projects/` to the old address and change the three places that name the new one. When the host can forward addresses itself, use that instead (see below).

### A new version of a shared file

If the host stores `css/site.css` or a script for a long time, returning visitors may see the old one for that long. Keep the storage time short for these files, as below.

## Before this replaces the live site

The downloads and the Sample Vault save each request as a row in Scan2Plan's private Google Sheet, through the address set in `js/gate.js` (`window.GATE_ENDPOINT`). It is set only there.

1. Find out where the live site's forms send their entries today, and get a copy of what they have collected.
2. Once the site is on its host, send one test through a download and one through the Sample Vault, and check that both rows arrive.

The page sends a `POST` whose body is JSON text, `{"file": …, "email": …, "page": …}`, as `text/plain`. It cannot read a reply, so it cannot tell a visitor that saving failed: look at the sheet now and then. The address is visible to anyone who reads the page, so the script must only add rows and never show them. If junk rows arrive, publish the script again under a new address and change it here.

If the address is ever empty, nothing is saved, and the Sample Vault request opens the visitor's own mail program instead.

## What the host must set

On Vercel, `vercel.json` already sets everything in the two lists below, except the first row. Deploy this folder as it is: no framework, no build command. If the site is served from inside another project, that project must carry these settings; the forwarding pages work either way.

The site must sit at the top of a domain, not in a subfolder.

| Setting | Value |
|---|---|
| Main address | `https://scan2plan.io`. Forward `http://` and `www.` to it permanently (301 or 308) |
| Slash at the end | Keep it: `/faq/`, and forward `/faq` to `/faq/`. Every link, the sitemap and each page's own address use the slash. GitHub Pages does this by itself. On Vercel, set `trailingSlash` to `true` |
| Unknown addresses | Serve `404.html` with status 404 |
| Old addresses | Forward the 22 in the table below permanently (301 or 308). The forwarding pages do the job until then |
| Compression | Brotli or gzip for HTML, CSS, JavaScript, SVG and XML |
| Storage time (`Cache-Control`) | HTML, CSS and JavaScript: `no-cache`. Pictures, films and fonts: 30 days or more |
| Films | Type `video/mp4`, and answer requests for part of a file (`Range`). Safari needs both |
| `.well-known/` | Publish it. Some hosts skip folders that start with a dot |
| Connection | HTTP/2 or HTTP/3, TLS 1.2 or newer, IPv6 |
| Reader access | Do not block search engines or AI readers |

Headers for every page:

```
Strict-Transport-Security: max-age=31536000
X-Content-Type-Options: nosniff
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: camera=(), microphone=(), geolocation=()
Content-Security-Policy: frame-ancestors 'self'
```

Do not add `X-XSS-Protection`. A fuller `Content-Security-Policy` is possible. It must allow the site itself, inline styles, the inline `importmap`, `speculationrules` and `application/ld+json` blocks, the three frames below, and, for the forms, `script.google.com` and `script.googleusercontent.com`. Try it in report-only mode first.

Once, with the domain: a CAA record that names who may issue certificates, and DNSSEC if the registrar offers it. After the move: send `sitemap.xml` to Google Search Console and Bing Webmaster Tools, and set up a monitor that reports when the site is down.

### Old addresses

| Old address | Goes to |
|---|---|
| `/newslettermockup_best` | `/assurance/` |
| `/projects/33-35-academy-st` | `/work/` |
| `/projects/athletic-center` | `/work/` |
| `/projects/demand-better-rfps` | `/article/demand-better-rfps/` |
| `/projects/facades-in-a-ny-minute` | `/article/facades/` |
| `/projects/introducing-our-bimcad-standards` | `/article/bimcad-standards/` |
| `/projects/lod-300-commercial-case-study` | `/work/` |
| `/projects/native-archicad-support` | `/article/native-archicad-support/` |
| `/projects/residential-case-study` | `/work/` |
| `/projects/scan2plan-founder-v-owen-bush-on-entrearchitect-studio-podcast` | `/about/` |
| `/projects/scan2plan-landscape` | `/article/scan2plan-landscape/` |
| `/projects/special-projects` | `/article/special-projects/` |
| `/projects/why-scan2plan-is-faster` | `/article/why-faster/` |
| `/projects` | `/work/` |
| `/scan2plan-terms-conditions` | `/legal/terms/` |
| `/discovery` | `/book/` |
| `/start` | `/book/` |
| `/contact-us` | `/book/` |
| `/services` | `/work/capabilities/` |
| `/standards` | `/assurance/` |
| `/input-form` | an Airtable form; the address is in `vercel.json` |
| `/feedback` | an Airtable form; the address is in `vercel.json` |

**Never remove `/scan2plan-terms-conditions`.** It is the address printed in every Scan2Plan proposal, so it must always open the current terms, with and without the last slash.

The first 15 came from search results. The last seven worked on the live site on January 1, 2027. `/discovery` is in emails to clients, so keep it. A change to an address must be made in both its folder and `vercel.json`.

## What the site reaches outside this folder

Fonts and scripts all come from this folder. No analytics is installed. If one is added, the Privacy page must say so.

### Embedded frames

| Page | Frame | Source |
|---|---|---|
| `/book/` (Start a Project) | Google Calendar appointment booking | `calendar.google.com/calendar/appointments/schedules/AcZssZ1OJdHClle_0X8Skw30J-pgnXCHq5hx8vY-mntiaTF_GVu-ftQj7BYBapnIY_dT7Qu3o0RIAPiS` |
| `/case/guild/` (The Guild House) | the project film | `www.youtube-nocookie.com/embed/SFkJOYRsXEs` |
| `/podcast/<n>/` (33 episode pages) | the episode player | `creators.spotify.com/pod/profile/practice-forward-podcast/embed/episodes/…` (one per episode; the id comes from the episode's Spotify link) |

### Outside links

| Page | Link | Goes to |
|---|---|---|
| `/workshops/` | the four booking links | `calendar.app.google/DKJs66boWGezev6r5` (Google Calendar booking page) |
| `/podcast/` and the episode pages | Apple Podcasts, Spotify, YouTube per episode | `podcasts.apple.com/us/podcast/…/id1818278951`, `podcasters.spotify.com/pod/show/practice-forward-podcast/…`, `www.youtube.com/watch?v=…`; the channels `www.youtube.com/@PracticeForwardPodcast` and `www.youtube.com/@scan2plan878` |
| `/podcast/<n>/` | each guest's firm | the firm's own site (about thirty, for example `www.shoparc.com`, `www.bunchdesign.net`) |
| footer (every page) | social | `www.linkedin.com/company/scan2plan/`, `www.youtube.com/@scan2plan878`, `x.com/Scan2Plan_io` |
| `/case/guild/` | the newspaper story | `www.timesunion.com` |
| `/assurance/`, `/spec/…`, the papers | cited standards | `bimforum.org`, `usibd.org`, `boma.org`, `www.cmaanet.org` (one PDF), `content.aia.org` (one PDF), `ascelibrary.org`, `getitright.uk.com`, `www.autodesk.com`, `www.twinearch.com` |

### Email addresses and phone

| Where | Address | How |
|---|---|---|
| footer (every page), `/book/`, `/about/` | `building@scan2plan.io` | plain `mailto:` links, printed |
| `/book/` (the three Open the Door links), `/careers/`, `/podcast/` | `v@scan2plan.io` | `mailto:` links with a subject filled in; the address is in the link, not printed |
| footer (every page), `/book/` | `(518) 362-2403` | a `tel:+15183622403` link |

## Downloads

Twenty-four downloads ask for an email address and then open a file on Google Drive. The list of files is at the top of `js/gate.js`.

| Document | Gate on | Drive file |
|---|---|---|
| Client Guide | `/assurance/` and the spec pages (`/spec/language/`, `/spec/castle/`, `/spec/chart/`); `/partners/` links to it | `drive.google.com/file/d/1Ueu-2bzmgpZJOi-vavlA-NVW_-leXC9N/view` |
| Vendor Pack | `/work/capabilities/`; `/partners/` links to it | `drive.google.com/file/d/19s2GwJW-quspM8mIqJ4HRyGZvFh_f9ue/view` |
| Scan2Plan BIM Standards | `/assurance/` and the spec pages | `drive.google.com/file/d/16oeTaaGFv5n_MbPy7mzGoPHOUnctQ2I_/view` |
| The Castle · Revit (three `.RVT`) | `/spec/castle/` | `drive.google.com/drive/folders/1vN5fwD83R57YEyo70y-rLGjFqMgN9gg3` |
| The Castle · AutoCAD (three `.DWG`) | `/spec/castle/` | `drive.google.com/drive/folders/1ul_hDFib8FuAZa_XTdkcQLvUpzk24gPJ` |
| The Castle · PDF (three sheet sets) | `/spec/castle/` | `drive.google.com/drive/folders/1BnMJ5if4qZvBaGmlhKmaVXux2SoeMIA6` |
| Samples: 18 files (the Castle and Farm Estate, LoD 200, 300, 350, in Revit, AutoCAD and PDF) | `/work/samples/` | one Drive file each; the list is in `js/gate.js` |

Every file and folder must stay shared as "anyone with the link", or the visitor meets a sign-in page.

The 13 RFP clauses on `/spec/language/` have a COPY button. They will need a download link if Word versions are made.

## To remember

- `.well-known/security.txt` expires on 31 December 2027. Give it a new date before then.
- `/legal/terms/` holds the current terms and shows no date. `/legal/terms-2026/` holds the terms for proposals sent before January 7, 2027. Keep it: signed proposals depend on it. It is left out of the sitemap and the menus, and search engines are asked not to list it.
- The Privacy and Accessibility pages are plain-English drafts for a lawyer to read.
- The chart, the clauses and the Castle comparison under `/spec/` come from Scan2Plan BIM Standards, issued 8 December 2026. The Castle downloads are the older sample files until they are replaced under the same links.
- This repository is the source. An export from the older build folder would undo these changes.
