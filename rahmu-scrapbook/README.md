# Dear Rahmu ♡ — A Secret Scrapbook

A handmade, vintage Pinterest-inspired digital scrapbook website built with pure HTML, CSS, and vanilla JavaScript — zero complicated setup needed!

---

## 📁 Project Folder Structure

```text
rahmu-scrapbook/
├── index.html          # Main website structure (all 7 pages)
├── style.css           # Vintage scrapbook design, colors & animations
├── script.js           # Buttons, envelopes, card flips, lightbox & music player
├── content.js          # ⭐ EDIT THIS FILE to change text, photos, reasons & music
├── assets/
│   ├── photos/         # Put your real pictures here
│   ├── music/          # Put your MP3 song here
│   └── decorations/    # Pressed flowers, wax seal & sparkle doodles
└── README.md           # This beginner guide
```

---

## 1. How to Open and Run It

You don't need to install anything!

1. Open the `rahmu-scrapbook` folder on your computer.
2. Double-click **`index.html`**.
3. It will open right in your web browser (Chrome, Edge, Safari, or Firefox).
4. Click **"Open your little surprise"** on the secret envelope to explore all 7 chapters!

*(Optional for smooth editing: if you use VS Code, you can install the "Live Server" extension, right-click `index.html`, and click "Open with Live Server" so it auto-refreshes whenever you save.)*

---

## 2. How to Replace the Placeholder Pictures

All photos live inside `rahmu-scrapbook/assets/photos/`.

1. Copy your real pictures (`.jpg`, `.jpeg`, `.png`, or `.webp`) into `assets/photos/`.
2. Rename them cleanly without spaces, for example:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
3. Open **`content.js`** using Notepad or VS Code.
4. Look for the **`heroPolaroids`** section (Page 2 collage) and **`memories`** section (Page 3 gallery).
5. Replace the placeholder path with your filename:
   ```js
   image: "assets/photos/photo1.jpg",
   ```
6. Update the `caption`, `date`, and `note` right below it.
7. Save `content.js` and refresh your browser (`F5` or `Ctrl + R`).

**Tip:** Square (`1:1`) or vertical (`4:5`) photos look best inside Polaroid frames!

---

## 3. How to Edit the Messages & 100 Reasons

Everything is neatly organized inside **`content.js`**:

- **Envelope message (Page 1):** Find `envelope:`
- **Homepage heading, quote & stickers (Page 2):** Find `home:`
- **Photo captions (Page 3):** Find `memories:`
- **100 Reasons (Page 4):** Find `reasons:` — change any line inside quotes `"..."`, or add more lines with a comma at the end.
- **Chudail Corner cards & button message (Page 5):** Find `chudail:`
- **Birthday Letter (Page 6):** Find `letter:`
- **Final Secret message (Page 7):** Find `surprise:`

**Important rule:** Always keep the quote marks `"..."` and commas `,` where they are!

---

## 4. How to Add Your Own Music

By design, music **never autoplays**. Visitors click the little vinyl Play button in the bottom corner whenever they want.

1. Pick a soft MP3 song file.
2. Put it inside `rahmu-scrapbook/assets/music/` and name it something simple like `our-song.mp3`.
3. Open **`content.js`** and find the `music:` section near the top:
   ```js
   music: {
     src: "assets/music/our-song.mp3",
     title: "Our Song",
     subtitle: "Add your MP3 in assets/music/",
     customSubtitle: "Playing for Rahmu ♡"
   },
   ```
4. Save `content.js` and refresh your browser.

*If you leave `src: ""` empty, the player automatically plays a gentle built-in music-box melody with zero errors!*

---

## 5. How to Upload It to GitHub

1. Create a free account at [github.com](https://github.com) if you don't have one.
2. Click the **`+`** icon in the top right → **"New repository"**.
3. Name it something cute like `dear-rahmu` and set it to **Public** (or Private if you have Pro).
4. Click **"Create repository"**.
5. On the next screen, click **"uploading an existing file"**.
6. Drag and drop **everything INSIDE** `rahmu-scrapbook/` (`index.html`, `style.css`, `script.js`, `content.js`, `assets/` folder, and `README.md`).
   - ⚠️ Make sure `index.html` is in the main/top folder of your repository — **not** nested inside an extra `rahmu-scrapbook/` folder!
7. Scroll down and click **"Commit changes"**.

---

## 6. How to Publish It With GitHub Pages (Free Link!)

1. Inside your GitHub repository, click **Settings** (top tab).
2. On the left menu, click **Pages**.
3. Under **Build and deployment → Branch**, select **`main`** and **`/ (root)`**.
4. Click **Save**.
5. Wait 1–2 minutes and refresh the page. GitHub will show your live link:
   `https://your-username.github.io/dear-rahmu/`
6. Open that link on your phone first to test it, then send it to Rahmu! ♡

---

## 7. Quick Troubleshooting (Common Beginner Errors)

| Problem | Simple Fix |
| :--- | :--- |
| **A photo shows the placeholder or looks broken** | Check spelling and capitalization! `Photo1.JPG` is different from `photo1.jpg` on GitHub Pages. Keep filenames lowercase with no spaces. |
| **Text stopped showing up after editing `content.js`** | You probably accidentally deleted a quote `"` or a comma `,`. Undo your last edit (`Ctrl + Z`), check the line you edited, and make sure every line ends with a comma `,` inside lists. |
| **Changes aren't showing on GitHub Pages yet** | GitHub takes 1–3 minutes to update. Try a hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac). |
| **Music doesn't play when clicking Play** | Make sure the file is `.mp3` inside `assets/music/` and matches the exact name in `content.js` (`src: "assets/music/your-file.mp3"`). |
| **The page looks blank when deployed on GitHub** | Double-check that `index.html` is directly in the main folder of your GitHub repository, not inside a subfolder. |

---

Made with warmth, patience, and lots of care for **Rahmu ♡**.
