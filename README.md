# Gradefolio — GPA & CGPA Calculator

A credit-weighted GPA calculator with an editable current draft, semester history and CSV export.

**[Open live demo](https://mek-khondakar.github.io/cgpa-calculator/)** · [GitHub profile](https://github.com/mek-khondakar)

## Desktop preview

![Desktop preview of Gradefolio — GPA & CGPA Calculator](docs/desktop-preview.jpg)

Captured from the live GitHub Pages deployment in a 1348 × 926 desktop browser.

## Features

- Credit-weighted GPA and cumulative weighted CGPA
- Dynamic course inputs including fractional credits and editable grade points
- Save and remove semester records
- Example 4.00 grade scale and explanation of the weighted formula
- CSV export and local persistence

## Technology

HTML5, CSS3, JavaScript (ES modules), LocalStorage. No external UI frameworks or services are needed.

## Run locally

1. Clone this repository or download the source.
2. From the repository folder, run a static server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open `http://localhost:8000` in a browser.

## Testing

Run:

```sh
node --test
```

Weighted GPA, invalid/empty input and cumulative GPA tests.

## Structure

- `index.html` — responsive application layout.
- `style.css` — styling, responsive breakpoints and states.
- `app.js` — interaction and rendering.
- `utils.js` — shared helpers.
- `logic.js` — pure domain logic functions and calculations.
- `logic.test.js` — automated Node.js unit tests.
- `package.json` — dependency-free Node test command.

## Notes and limitations

The grade scale is illustrative, not an official Uttara University grading policy. Check your university's credit, grading and repeat-course rules.

## Project context

A learning-oriented portfolio project created with AI-assisted development for the repository owner's study and practice. The source is available for review, learning and further improvement.
