# SarahOS — GitHub Pages starter

## Run locally
Open `index.html` in a browser.

## Publish with GitHub Pages
1. Create a GitHub repository (for example `sarah-os`).
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder to the repository root.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then save.

## Add photos
1. Put image files in `assets/photos/` (create the `photos` folder if needed).
2. Open `script.js` and find `const photoFiles = [...]` near the top.
3. Add each file path as a quoted entry, for example:

```js
const photoFiles = [
  "assets/photos/first-date.jpg",
  "assets/photos/cooking-together.png",
];
```

Use the exact filename and capitalization. JPG, PNG, and WebP are good choices.

## Add messages
In `script.js`, find `const personalMessages = [...]` and add entries like:

```js
const personalMessages = [
  { title: "The day we made dinner", text: "I still think about how much fun that was. ♥" },
  { title: "A little reminder", text: "You make ordinary days feel special." },
];
```

The Messages desktop icon will display these. You can edit the sample letter in the `letter` section of `openDesktopItem()` in `script.js`.

## Personalization
The repair-access screen now includes Zimo, girlfriend privileges, and lifetime happiness. The payment defaults are 520 hugs, 1,314 kisses, and 8,050 cuddle hours.
