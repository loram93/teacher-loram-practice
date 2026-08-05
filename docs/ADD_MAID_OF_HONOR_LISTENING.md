# Add the Maid of Honor Listening Activity

This update adds:

```text
activities/maid-of-honor-listening/index.html
```

It also updates:

```text
practice-hub/index.html
assets/css/styles.css
```

## Activity sections

1. Listening for the Gist — 3 questions
2. Listening for Detailed Information — 5 interpretation questions
3. Vocabulary Matching — 8 expressions
4. Shadowing Studio — 5 timestamped lines and optional browser recording

The scored result is out of 16. Shadowing is not graded.

## Video integration

The page embeds the YouTube video through the YouTube IFrame Player API. The
timestamp buttons use JavaScript to seek to and play short extracts.

If embedding is unavailable, students can use the `Open on YouTube` link.

## Privacy

The optional pronunciation recording:

- is created in the student's browser;
- is not uploaded;
- is not stored by GitHub Pages;
- disappears when the page is refreshed.

Microphone recording works on HTTPS and localhost in supported browsers.

## Apply the patch

Extract:

```text
teacher-loram-listening-maid-of-honor-patch.zip
```

Copy everything inside the extracted folder into the root of your local
`teacher-loram-practice-github-pages` repository and replace existing files.

## Test locally

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/activities/maid-of-honor-listening/
```

Also check:

```text
http://localhost:8000/practice-hub/
```

Stop the server with `Ctrl + C`.

## Publish

```bash
git status
git add .
git commit -m "Add maid of honor listening activity"
git push
```

The final address will be:

```text
https://loram93.github.io/teacher-loram-practice/activities/maid-of-honor-listening/
```
