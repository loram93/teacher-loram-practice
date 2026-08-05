# Maid of Honor Listening — Step-by-Step Version

This version changes the activity from one long page into a guided six-step flow.

## Steps

1. Introduction
2. Listening for the Gist
3. Listening for Detailed Information
4. Vocabulary Matching
5. Shadowing Studio
6. Final Result

## Progress rules

- The student can always return to the previous step.
- Gist, detailed-information and vocabulary steps unlock only after answers are checked.
- The shadowing step unlocks the result after all five lines are marked as practised.
- Answers and scores remain available when the student moves backwards.
- The embedded video remains visible beside the current step on desktop.
- On mobile, the video appears above the current step.

## Scoring

```text
Gist:            3 points
Interpretation:  5 points
Vocabulary:      8 points
Total:          16 points
```

Shadowing is completed but not graded.

## Apply the patch

Extract:

```text
teacher-loram-listening-step-by-step-patch.zip
```

Copy everything inside the extracted folder into the root of the local repository
and replace existing files.

## Test

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/activities/maid-of-honor-listening/
```

Also verify the activity card:

```text
http://localhost:8000/practice-hub/
```

Stop the server with `Ctrl + C`.

## Publish

```bash
git status
git add .
git commit -m "Convert maid of honor listening into step-by-step flow"
git push
```
