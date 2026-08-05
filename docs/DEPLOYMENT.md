# Update and deploy the website

These steps assume that your existing local Git repository is called
`teacher-loram-practice` and is already connected to:

```text
https://github.com/loram93/teacher-loram-practice.git
```

## Important: copy the contents, not the outer folder

After extracting the ZIP, open the extracted folder. Copy everything inside it:

```text
.nojekyll
.gitignore
404.html
README.md
index.html
assets/
activities/
docs/
meet-the-teacher/
practice-hub/
```

Paste those items into the root of your existing local repository.

The correct local repository root is the folder that already contains the hidden
`.git` folder.

Do not copy the entire extracted folder as one nested folder inside the repository.

## Recommended update workflow

Open Git Bash inside your existing `teacher-loram-practice` repository.

Check your location:

```bash
pwd
ls
```

The `ls` command should show `index.html`, `assets`, `activities`,
`meet-the-teacher`, and `practice-hub`.

Check what changed:

```bash
git status
```

Add the new and modified files:

```bash
git add .
```

Create the commit:

```bash
git commit -m "Redesign site with Meet the Teacher and Practice Hub"
```

Push:

```bash
git push
```

GitHub Pages will redeploy automatically.

## Check the deployment

Repository homepage:

```text
https://github.com/loram93/teacher-loram-practice
```

Published site:

```text
https://loram93.github.io/teacher-loram-practice/
```

GitHub deployment status:

1. Open the repository.
2. Select `Actions`.
3. Open the latest `pages build and deployment` workflow.

The new version may take a few minutes to appear.

## Local preview before pushing

From the repository root:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

Stop the local server with `Ctrl + C`.

## Common problems

### The old version is still visible

Use a hard refresh:

- Windows: `Ctrl + F5`
- macOS: `Command + Shift + R`

Also verify that the most recent GitHub Pages workflow completed successfully.

### A 404 page appears

Confirm that `index.html` is directly in the repository root and that GitHub Pages
uses:

```text
Branch: main
Folder: /(root)
```

### Git says there is nothing to commit

Run:

```bash
git status
```

Make sure you copied the new files into the same folder that contains `.git`.
