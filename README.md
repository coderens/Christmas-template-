# Christmas card template

Three presents sit under a rotating Christmas tree. The left gift opens a bouquet of tulips, the middle one reveals a teddy bear and a letter, and the right one lights up a heart with the recipient’s name.

**Start with [setup.html](setup.html) in a browser.** The editor makes [config.js](config.js) for you. The recipient opens [index.html](index.html). You can also [edit one file directly on GitHub](#edit-directly-on-github).

## 1. Make a copy

1. On GitHub, choose **Code → Download ZIP**. Extract the whole folder. Keep the original folder as a blank template and duplicate it for each recipient.
2. Open the copy and double-click **setup.html**. If GitHub shows source code, you’re still looking at the repository. Open the extracted file on your computer.
3. You can also use the editor on a phone once your copy is published. Add `setup.html` to the end of the site URL, after the final slash.

No packages, build command or server are required. Drafts stay in the current tab. Save your work before closing or refreshing it.

## 2. Write the message

1. In **Message**, type the recipient’s name in the field marked `[name]`. The greeting, flower caption, teddy and final heart update together.
2. Enter an optional sign-off. Leave it blank to hide it on both the letter and the last gift.
3. Type your letter in the field marked `{message}`. Leave a blank line between paragraphs. Use `[name]` anywhere in the letter to insert the recipient’s name. Empty recipient and message fields keep their placeholders in the preview and saved template.
4. Expand **Tree, flowers, teddy & heart** to change the heading, flower caption, and text on either heart. Both hearts use the recipient’s name when left blank. The teddy shows the name in uppercase stitches. For a long name, enter a short nickname in **Teddy’s heart**. This leaves the letter and final heart unchanged.
5. Set the letter language to `fil` for Filipino or `en` for English. This helps screen readers. You supply the wording.

## 3. Choose the colors

Select **Colors** and choose a palette. Pick the palette first because it replaces all 14 colors. These examples use the card’s own drawing code.

| Violet | Rose | Frost | Holly |
| :---: | :---: | :---: | :---: |
| ![Violet tulips and brown teddy](docs/violet.webp) | ![Pink tulips and pink teddy](docs/rose.webp) | ![Blue tulips and blue teddy](docs/frost.webp) | ![Red tulips and caramel teddy](docs/holly.webp) |

1. Tap a color swatch to use the picker, or type a six-digit hex code including the `#`.
2. Adjust the tulips, teddy, envelope, hearts, and text glow separately. Tulip colors also appear on the tree and beside the letter.
3. Expand **Tree, lights & wrapping paper** for the tree, garland, star, and each gift’s box and ribbon.
4. Choose **Refresh preview** on a computer or **Preview** on a phone. Open the gifts to see your changes.

**For a blue card with no sender**, choose **Frost** and clear **Sign-off**. To change just the flowers, teddy, and envelope to blue, keep the other colors and use `#67B7FF`, `#568BE2`, and `#82C9FF` respectively.

## 4. Keep, change or turn off the music

**Take A Chance With Me** by NIKI is included at `Music/take-a-chance-with-me.m4a`. The card automatically tries to play it at 45% volume and loops the same track across all three gifts. If the browser waits for a gesture, tap the music button or open a gift.

To keep the included song, leave the settings as they are. For a silent card, clear **Audio file path** and save. To use another track, follow these steps.

1. Place an audio file you can share in the [Music](Music/) folder. For example, name it `song.mp3`.
2. Under **Music**, enter `Music/song.mp3`. Match the folder and filename exactly. Use a local MP3, M4A, WAV, or OGG file. Spotify and YouTube links won’t work.
3. Enter a track label, set the volume, and choose whether playback should start automatically. Some browsers need a tap first. Tap the music button to play or pause.
4. For a GitHub copy, open its **Music** folder, choose **Add file → Upload files**, and commit the track. Saving the settings only saves the path.

## 5. Save and check the card

1. Select **Save → Download config.js**. Move it into the same folder as `index.html`, replacing the sample file. If your browser adds `(1)`, rename the file to exactly `config.js`.
2. Open **index.html** and tap all three presents. Drag the flowers, wait for the teddy, read to the end of the letter, and check the name in the last heart. Use **×** or **Escape** to go back.
3. For GitHub, you can use **Copy settings** instead. Paste over the entire contents of `config.js` in your copy and commit. The editor never pushes changes to GitHub.

## Edit directly on GitHub

Open [config.js](config.js) in your own repository and click the pencil. Edit the values in quotes. Keep the field names, commas, brackets and the `const CHRISTMAS =` line intact. Select **Commit changes** when you’re done.

| Field | What to enter |
| --- | --- |
| `recipient` and `signoff` | A name and an optional closing. Use `""` for no sender. |
| `title` and `flowerCaption` | Tree heading and bouquet caption |
| `greeting`, `messages`, `language` | Letter heading, one string per paragraph, and language code |
| `bearText` and `heartText` | Optional overrides for the teddy and the final heart |
| `colors.accent`, `flowers`, `teddy`, `envelope`, `heart` | Six-digit hex colors inside the `colors` section |
| `tree`, `garland`, `star` | Tree and light colors in the same section |
| `leftPaper`, `leftRibbon`, `middlePaper`, `middleRibbon`, `rightPaper`, `rightRibbon` | Each box and bow, from left to right |
| `music` | `file` is a local path or `""`. Set `title`, `volume` from 0 to 1, and `autoplay` to `true` or `false`. |

Replace `[name]` only in the `recipient` field and `{message}` in the `messages` list. Keep the `[name]` tags in the greeting and caption so the card fills them in automatically.

```js
"recipient": "[name]",
"signoff": "",
"title": "Merry Christmas",
"flowerCaption": "Tulips for [name]",
"greeting": "Merry Christmas, [name]!",
"messages": [
  "{message}"
],
```

Use `\"` for a double quote inside a string and `\n` for a line break. The editor handles both for you.

## Publish a copy with GitHub Pages

**Check your privacy first.** Anyone with access to the repository or published website can read the letter and access its files. Keep private details out of a public copy.

1. Use a separate repository for each recipient. If **Use this template** is available, choose **Create a new repository**. Otherwise create an empty repository, upload the extracted contents, and commit. Keep `index.html`, `config.js`, `scripts/`, `styles/`, and `Music/` at the top level.
2. In your copy, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then **main** and **/(root)**. Click **Save**.
3. Wait for the deployment to finish. Open the site URL shown in **Pages** and check it on your phone. Share the card’s main URL. Keep the editor URL ending in `setup.html` for yourself.
4. To reuse your blank repository with GitHub’s **Use this template** button, its owner can enable **Settings → General → Template repository**.

### Quick fixes

- **Still seeing placeholders?** Check that the new `config.js` sits beside `index.html` and that you committed it to the correct copy. Reload after deployment finishes.
- **A gift opens too fast?** Let the middle box finish opening. A second tap skips the teddy. Reduced motion shortens the sequence.
- **No sound?** Check the path and capitalization, then tap the music button. A blank path hides it. Try MP3 if your device cannot play another format.
- **Card won’t start?** Keep the extracted folders together. Check for missing commas or quotation marks in `config.js`, or generate a new file with the editor.

[GitHub’s Pages guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [Creating a template repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-template-repository)
