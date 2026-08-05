# Edit website content

## Main files

### Landing page

```text
index.html
```

Use this file to change the main introduction and the two large entry cards.

### Meet the Teacher

```text
meet-the-teacher/index.html
```

This page contains:

- professional introduction
- personal interests
- methodology
- class experience
- clubs and projects
- testimonials
- portfolio images
- final call to action

### Practice Hub

```text
practice-hub/index.html
```

This file controls the list of published activities.

### Shared design

```text
assets/css/styles.css
```

Main brand variables are at the top:

```css
--navy: #0a0655;
--green: #7cf29d;
--green-strong: #00cc66;
--pink: #eb0561;
--orange: #ff7a32;
--blue: #4d7ee8;
--cream: #f8f4eb;
```

Changing these variables updates the main website design.

## Images

Logo:

```text
assets/img/teacher-loram-logo.png
```

Portfolio images:

```text
assets/img/meet/
```

The current images are optimized WebP files for faster loading.

When replacing an image:

1. Keep the same filename to avoid changing HTML.
2. Prefer WebP.
3. Keep the width near 800–1200 pixels.
4. Compress the image before publishing.

## Testimonials

Testimonials are written as normal HTML blocks in:

```text
meet-the-teacher/index.html
```

Search for:

```html
<article class="testimonial">
```

Duplicate or remove complete blocks as needed.

## Prices and plans

The current Meet the Teacher page intentionally does not publish prices. The source
portfolio contained prices and package information, but these details change more
often than the teacher profile.

If you later create a plans page, place it in:

```text
plans/index.html
```

Then add a navigation link in the `header()` output or manually in each page.

## Instagram

The current public link is:

```text
https://www.instagram.com/teacher.loram/
```

Search the HTML files for that address if it needs to be updated.
