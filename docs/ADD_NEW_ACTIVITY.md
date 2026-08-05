# Add a new activity to the Practice Hub

## 1. Create the activity folder

Use a short lowercase name with hyphens:

```text
activities/listening-travel/
```

Place the activity file inside the folder and name it:

```text
index.html
```

The resulting address will be:

```text
https://loram93.github.io/teacher-loram-practice/activities/listening-travel/
```

## 2. Add a return link

For an activity inside `activities/activity-name/`, use:

```html
<a href="../../practice-hub/">Back to Practice Hub</a>
<a href="../../">Home</a>
```

Relative links are important because the website is published under the repository
path `/teacher-loram-practice/`.

## 3. Add the activity to the hub

Open:

```text
practice-hub/index.html
```

Duplicate one existing `<article class="activity-card">...</article>` block and
change:

- metadata
- title
- description
- link

Example:

```html
<article class="activity-card">
  <div class="activity-meta">
    <span>B2</span>
    <span>Listening</span>
    <span>10 questions</span>
  </div>

  <h3>Listening: The Future of Work</h3>

  <p>
    Watch the video, answer gist and detail questions, and review useful language.
  </p>

  <div class="card-actions">
    <a class="button" href="../activities/listening-future-of-work/">
      Start activity
    </a>
  </div>
</article>
```

## 4. Test locally

```bash
python -m http.server 8000
```

Open the Practice Hub and test every link.

## 5. Commit and publish

```bash
git add .
git commit -m "Add listening activity"
git push
```
