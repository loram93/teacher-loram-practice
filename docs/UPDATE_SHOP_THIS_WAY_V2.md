# Shop This Way V2 — New Applications

This update replaces the first version with four new applications of the class
topic. The slide activities are used only as the source for topic, level and core
language.

## New four-page sequence

1. Store mission
   - Eight customer situations.
   - Students choose where to go inside a large store.
   - New vocabulary: fitting room, customer service desk, self-checkout,
     pharmacy, bakery, electronics section, checkout and aisle.

2. Order summary detective
   - Functional reading of an online order summary.
   - Vocabulary: sale discount, delivery fee, out of stock, receipt, return
     policy, exchange and refund.

3. Customer review
   - Original customer review plus store reply.
   - Main idea, evidence selection and meaning from context.
   - Vocabulary: order tracking, sold out, return policy, refund and good value
     for money.

4. Smart shopper challenge
   - Six decision-based scenarios.
   - Applies impulse purchase, final price, exchange policy, shopping list,
     restocking and urgency messages.

## Logo

The header logo is now:

```text
245 px on desktop
195 px on mobile
```

The header height and sticky progress position were adjusted accordingly.

## Files changed

```text
activities/shop-this-way-review/index.html
practice-hub/index.html
assets/css/styles.css
```

## Test locally

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000/activities/shop-this-way-review/
```

Also check:

```text
http://localhost:8000/practice-hub/
```

## Publish

```bash
git status
git add .
git commit -m "Redesign Shop This Way with new applications"
git push
```
