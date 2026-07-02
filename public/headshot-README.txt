YOUR HEADSHOT
=============

Your photo lives in THIS folder named exactly:

    thoshith-a.jpg

(A square-ish crop, ~600x600px or larger, works best. The name-bearing
filename is deliberate — it helps the portrait rank in Google Images
for name searches. If you replace the photo, keep this exact filename.)

It appears automatically in the hero/about when the site opens.
If the file is missing, an elegant "TA" monogram is shown instead.

The filename is referenced in FOUR places — keep them in sync if you
ever change it:
  1. src/data/profile.ts        (headshot path — drives the <img>)
  2. index.html og:image + twitter:image
  3. index.html JSON-LD Person image
  4. index.html <link rel="preload" as="image">
