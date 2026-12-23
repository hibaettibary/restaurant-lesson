# Restaurant Complaints: interactive lesson reader

A2 Advanced, Unit 4, Lesson 2. Built with plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run it

Open `index.html`, or serve the folder (`python3 -m http.server`). YouTube embeds need a served page.

## Structure

| File | Responsibility |
|---|---|
| `js/lesson-data.js` | All lesson content, teacher cues and video IDs |
| `js/activities.js` | One renderer per slide type, plus shared quiz, sorter, video and audio components |
| `js/reader.js` | Navigation, slide list, teacher cue, fullscreen, keyboard and swipe |
| `css/base.css` | Fonts, colour tokens, element defaults |
| `css/layout.css` | Header, sidebar and page shell |
| `css/slides.css` | Shared controls and activity styles |
| `css/extras.css` | Cards under the first slide |
| `css/responsive.css` | Tablet and phone rules |
| `css/themes.css` | Slide colours and themed components |
| `css/final-slide.css` | Closing screen |

## Features

- 17 slides, deep links (`#slide-7`), keyboard arrows and swipe
- Matching and group sorting (tap or drag), quizzes with gap fill, sentence unjumble, role-play mode, writing word counter
- Answers are kept while moving between slides (they reset on reload)

## Implementation notes

- Wordwall activities in the source slides are rebuilt natively, so they work on touch screens and share one design.
- Audio uses the browser's built-in text-to-speech, so voices vary between devices.
- Video IDs are set in `LESSON.videos`. Both are filled in. If an ID is emptied, the thumbnail opens a YouTube search instead.
- Small typos in the source slides were corrected ("dvanced", "readint").
- The reader shell follows desktop screenshots of the reference (header, sidebar, title bar, cards below the slide). Tablet and phone layouts, the options menu and the teacher cue panel are my own design.
- Recruitment assessment demo, not an official Boston English Center page (`noindex`). Promotional buttons link to the real site.
- Font: Plus Jakarta Sans, self-hosted (SIL OFL, see `assets/fonts/LICENSE.txt`).

## Deploy

Import the repository in Vercel (framework preset: "Other", no build command), or drag the folder into Netlify Drop.
