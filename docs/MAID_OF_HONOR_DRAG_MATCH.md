# Maid of Honor Listening — Drag-and-Drop Vocabulary

This update changes the vocabulary step from dropdown menus to movable definition
cards.

## Interaction

### Computer

- Drag a definition card.
- Drop it beside the correct expression.
- Cards can be moved between expressions.
- A card can be dragged back to the definition bank.

### Phone or tablet

Native browser drag-and-drop is inconsistent on touch screens, so the activity
also supports:

1. Tap a definition card.
2. Tap the destination box.
3. Tap the card again to cancel the selection.

## Checking

The student must place all eight cards before checking.

After checking:

- correct rows appear in green;
- incorrect rows appear in pink;
- the correct definition appears below each incorrect match;
- the next step becomes available.

## Captions

The caption delay comes from the YouTube source. The website cannot change the
timing of YouTube captions. A note now recommends turning captions off if the
delay interferes with listening.

## Apply the patch

Extract:

```text
teacher-loram-listening-drag-match-patch.zip
```

Copy everything inside the extracted folder into the root of the local repository
and replace the existing files.

## Test

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/activities/maid-of-honor-listening/
```

Test the vocabulary step both by dragging and by tapping.

## Publish

```bash
git status
git add .
git commit -m "Add drag and drop vocabulary matching"
git push
```
