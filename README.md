# Bill Gouldd: The Vault (website)

Static site, plain HTML and CSS, no build step. Open `index.html` in a browser to preview.

## Pages
- `index.html`: landing page ("The Vault is open"), free lesson sign-up, what's in the Vault, the two offers.
- `course.html`: member course player (design reference for the GoHighLevel Membership area).
- `checkout.html`: one-time checkout, $59 full series or $299 Vault. `?offer=series` or `?offer=vault` preselects.

## What GoHighLevel provides (marked `GHL:` in the HTML)
- **Sign-up form** on `index.html`: replace with the GHL opt-in form. It creates the free member login with Lesson 1 open.
- **Course player**: lessons, videos and locking live in GHL Memberships. Lesson 1 is in the free offer; Lessons 2–7 are in the paid offers.
- **Checkout form** on `checkout.html`: replace with the GHL two-step order form (Stripe). The form here takes no payment.

## Videos
Lesson videos are not in this repo (Part 1 alone is 131 MB). They are uploaded to GHL.
Source files: `Video Editor/output/Bill Gouldd/Being On a Mission for Success/`.

## Still to fill (marked `TODO` in the HTML)
- Access period for each offer.
- Bill's approval of the rhino story wording.
- Final rhino artwork (`assets/img/rhino-sketch.jpg` is a draft).
- Remove `<meta name="robots" content="noindex">` at launch.

## Brand
Charcoal `#1E1F1B`, brass `#C9A24A`, bone `#ECE5D3`. Type: Big Shoulders Display (headlines), Source Serif 4 (text).
