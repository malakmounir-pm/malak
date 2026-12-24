# Malak Mounir: portfolio

Personal website of Malak Mounir, Senior Product Manager. Plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Files

| File | What to change there |
| --- | --- |
| `index.html` | All text: headline, case studies, experience, skills, contact |
| `style.css` | Colours (the `:root` block at the top), fonts and layout |
| `script.js` | The pixel cartoon, its dialogue and the sprites |
| `portrait.jpg` | Photo. Replace it with a file of the same name |
| `share.png` | Picture shown when the link is shared |
| `favicon.png` | Browser tab icon |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Social links

Open `script.js` and find `SOCIAL` at the top. Paste an address between the quotes, for example `url:'https://instagram.com/yourname'`. An empty `''` shows a friendly "coming soon" note. Delete a line to remove that link. The hero, side bar and footer all update together.

## Edit

Open a file on GitHub, click the pencil, change it and commit. The live site updates by itself, usually within a few minutes.

## Preview on your computer

Run `python3 -m http.server` in this folder and open http://localhost:8000.

## Deploy on GitHub Pages

Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save.
