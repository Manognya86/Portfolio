# Portfolio

The website of Manognya Lokesh Reddy: <https://manognya86.github.io/Portfolio/>

It opens on a workbench with things from five fields: vehicles, energy, health care, finance and security. Research, experience, papers, open source, projects, certifications, skills, leadership, a brief for the reader's role and contact follow.

It is a static page. There is no framework, no server and no tracking, and the built files are in the repository, so GitHub Pages needs no build step.

## The six effects

| Effect | Where on the page | Code |
| --- | --- | --- |
| Liquid cursor reveal | Top: move over the bench to see it the way a model does | `src/fx/liquid.js`, `src/sections/hero-scene.js` |
| Particle disintegration | Research: each object comes apart by itself, and under the pointer | `src/fx/disintegrate.js` |
| Hyperspace tunnel | Experience: the years pass one by one as you scroll through a data hall | `src/fx/tunnel.js` |
| 3D product flip | Projects: point at an object, scroll past it on a phone, or drag it. The card in Contact turns too; on a phone, tap it | `src/fx/flip.js` |
| Object click momentum | Skills: hit a battery cell, throw one, or pick a name | `src/fx/momentum.js`, `src/core/physics.js` |
| Agentic build | The opening on a first visit, and "A brief for your role" | `src/fx/agents.js` |

The agents are scripts that run in the browser. No model is called.

Three more sections have a scene of their own:

- **Papers:** a pile of the papers. The one being read or pointed at comes to the top, a marker runs over the author's name, and a click opens it (`src/fx/pile.js`).
- **Open source:** everything stands on one screen. A pad has one key for each entry, under the name of its company or project. The keys go down one after the other, or when somebody points at one or taps it, and the text and the laptop show the entry whose key is down (`wireLaptop()` in `src/main.js`). For a pull request, the old lines turn red, the new ones are typed in, and it is merged. Several pull requests for one project are one large work with a wider key: the laptop shows them in one list, as GitHub does, and merges one after the other. For each one, a light goes on in the key, and its link is marked in the text. Pointing at such a link opens that pull request on the laptop. The apps are shown in use, and the tools are run (`src/fx/laptop.js`). It needs no WebGL. Without JavaScript and on paper, the entries are a list.
- **Leadership:** a badge for each role, and medals, a football and a mridangam on the wall. They sway, swing when the pointer brushes past, spin on a click and can be pulled (`src/fx/wall.js`).

## Hosting

1. Put these files at the root of the repository, on the `main` branch.
2. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", then `main` and `/ (root)`.
3. The page is live a minute or two later.

If the repository gets another name, change `https://manognya86.github.io/Portfolio/` where it appears in the heads of `index.html`, `about.html` and the pages in `watch/`, and in `sitemap.xml`. Link previews and the copied brief use that address.

## Editing

- **Text:** all of it is in `index.html`, in plain HTML. The scenes read it from there.
- **Resume:** replace `assets/Manognya-Lokesh-Reddy-Resume.pdf`, keep the file name, and copy the same file over `resume.pdf`. That was its address on the site before this one, and links to it are still in use. A rebuild makes this copy too.
- **Certificates:** the pictures and the PDF are in `assets/certificates/`. The PDF keeps the name it had on the site before this one, for the same reason. For another badge, copy an `<li>` in the Certifications section.
- **Videos:** the films that are not on YouTube are in `watch/`, one folder each: the film (1920 by 1080, at most 100 MB, because GitHub takes no larger files), its captions, two pictures (`poster.jpg` stands there before the film starts, `preview.jpg` goes with a shared link) and the page. The Video links in Projects open these pages. For another film, copy a folder and change the texts in its `index.html`.
- **Code:** the program for Differential privacy is in `code/differential-privacy/`, with a README of its own. All other projects have their own repository.
- **Skills:** add or remove an `<li>` in the Skills section and it becomes a battery cell with that name on it. As many lie on the sill as fit; the rest drop in when their name is picked.
- **Projects:** copy an `<article class="project">`, put its picture in `assets/things/` (1500 by 1000 pixels, like the others, so that all of them have the same size on the page), add a line for it in `src/gl/things.js`, and rebuild.
- **Open source:** there is one entry for each project, the best known companies first. An entry consists of three things that stand in the same order everywhere: an `<li>` in the group with the name of its project, a `<div class="change">` on the laptop, and a `<button class="key">` on the pad. When another pull request for one of these projects has been merged, it goes into the entry that is there. Add a line with `***`, its number and its name to the `<pre>`, with the lines of the diff that matter below it, and a link to `<p class="fixes">` at the same place in the order. Then correct the numbers on the key, on the laptop, in the title of the entry and below the heading of the section. A project with only one pull request needs neither `***` nor `fixes`. A key has a short label and an icon of 24 by 24 units. A `<div class="bank">` holds the keys that stand under one name. A row has room for seven keys, and the key of a large work takes two or three of these places (`is-2`, `is-3`). Its lights come by themselves. In the `<pre>`, `+++` names a file and `@@ -758 +744 @@` says which line comes next in the old and in the new file. Below it stand lines from the diff on GitHub, without the indentation they all share. For a tool, a line with `>` is typed and a line with `<` is what the program printed. An app is shown by pictures of its page in `assets/open-source/`; a note in `index.html` explains the numbers on them.
- **Papers:** copy an `<li>` in the Papers section. To put its page in the pile, save a picture of the first page as `assets/papers/<name>.webp` (800 by 1035 pixels) and write `data-page="<name>"` on the `<li>`. For the marker, add the place of the name on that page to `PAGES` in `src/fx/pile.js`. Rebuild.
- **Leadership:** copy an `<li>`. The badge takes its words from the entry ("Treasurer, Student Activities Board" is a role and a group) and its color from `data-ink`.
- **The brief:** `data-brief="ml:2 research:1"` on an entry means it is second for the machine learning brief and first for the research one. Papers use `data-paper`.

After changing anything in `src/`, or a picture in `assets/bench`, `assets/papers`, `assets/studio`, `assets/things` or `assets/wall`, rebuild:

```
npm install
npm run build
```

This writes `js/site.js` and `resume.pdf`. It also writes `js/local.js`, a copy of the pictures for a page opened by double-clicking `index.html`. Visitors never download that one.

To look at the page on your own computer, open `index.html`, or run `npm run serve` and go to <http://localhost:5173>.

## Links worth knowing

| Address ends in | What it does |
| --- | --- |
| `?for=ml` | Sets the brief for that role: `perception`, `ml`, `llm`, `health`, `research` or `data` |
| `?build=1` | Plays the opening, even on a second visit |
| `?build=0` | Skips the opening |
| `?gl=0` | Shows the plain version, without the 3D scenes |

## When something is missing

Visitors who ask for reduced motion get still pictures and no opening. Without WebGL, on a computer that draws it too slowly, on a very small phone held sideways, or without JavaScript, the page is a plain document with the same content and pictures. If one scene's files fail to load, only that section is plain. It also prints.

## How the pictures were made

The bench and its close-ups, the objects in Research, the data hall and the evening scene in Contact were rendered with Cycles, Blender's path tracer. The people, forms and headlines in them are invented. The page draws with the pictures live:

- The whole page has one ground, the surface of the bench. Every scene is drawn over it, comes out of it at the top of its section and sinks back into it at the bottom (`src/core/stage.js`), so no section has an edge.
- One lamp lights the whole page, from the upper left, so every shadow falls to the lower right. In the pictures the shadows are path-traced. Those of the objects in Projects are calculated while the objects turn (`src/fx/flip.js`), and those of the badges and medals while they swing (`src/fx/wall.js`).
- Each picture of the bench exists twice: as a photograph, and as a model sees it. The liquid decides which one a pixel shows.
- The names in the model's view are written by the page (`src/sections/labels.js`), so they are sharp on every screen and never cut off.
- The objects in Research are pictures that come apart cell by cell.
- The data hall is one unrolled picture of its walls. Every pixel on screen looks up the spot that it sees.
- The objects in Projects are flat pictures, lit live as glass, film, paper or metal.
- In Papers, the pages from arXiv are the real first pages, without the mail addresses. The three from journals are title sheets, set from the title, authors and abstract of each paper.
- The laptop and the key pad in Open source were modeled for this page and are of no particular make. The pad is put together from pictures of its case and of its keys. These have three widths, and each of them is there twice, up and down. The light of the laptop's screen is a second picture on top of the first. The code on the screen is text: the lines are the real ones from the pull requests, and the output of the tools is what they printed. The apps are pictures of the published pages. The complaint was typed into the real checker, and the score is the one it gave.
- The things in Leadership were modeled for this page. The medals are a design of their own and do not copy real ones. The ribbons and cords are simulated, so everything swings by its own weight.

The screen on the tablet is a real one, from the SentraAI repository. The certificate and the badges are the originals from Oracle; only the frame was made for this page.

## Credits and licenses

The site shows these on `credits.html`, which is linked at the end of the page. The licenses of the car and of the X-ray of the hand ask for a credit, so keep that link.

- **Car:** based on [(FREE) Porsche 911 Carrera 4S](https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf) by Karol Miklas (Lionsharp Studios), licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Changes: badges removed, new paint, plate and lights, fewer polygons. The pictures made from it have the same license: the files in `assets/studio/` with `car` in their names.
- **X-ray of the hand:** [Metacarpal fractures](https://commons.wikimedia.org/wiki/File:Metacarpal_fractures.jpg) by Garrulus, licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Changes: cropped, toned and labeled. It is in `assets/things/hand.webp`, on the light panel in `assets/bench/`, and in `assets/share.jpg`.
- **X-ray of the chest:** [Normal posteroanterior (PA) chest radiograph](https://commons.wikimedia.org/wiki/File:Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg) by Mikael Häggström, CC0.
- **Monastery:** [photograph by Sergei Prokudin-Gorskii](https://commons.wikimedia.org/wiki/File:Prokudin-Gorskii_Saint_Nil_Stolbenskii_Monastery_03973.jpg), public domain. The faded half was made for this page.
- **Skies, surfaces and some objects:** [Poly Haven](https://polyhaven.com), CC0: Photo Studio Loft Hall, The Sky Is On Fire, Shanghai Bund, Rathaus, Plastered Wall, Industrial Microscope, Magnifying Glass 01, Stationery Supplies, Modular Electricity Poles.
- **Text:** [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), SIL Open Font License (`assets/fonts/OFL-Schibsted-Grotesk.txt`).
- **Lettering on the batteries and the license plate in the pictures:** Plate 65 (`assets/fonts/plate65.woff2` and `plate65-narrow.woff2`), drawn for this page by `tools/make-font.py`.
- [three.js](https://threejs.org), MIT license.
