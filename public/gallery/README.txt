DROP YOUR ACHIEVEMENT PHOTOS HERE
=================================

Save your photos in THIS folder (public/gallery/).

The website reads the list from:
    src/data/gallery.ts

Each entry there points to a file in this folder, e.g.:
    src: '/gallery/hackmind-hackathon.jpg'   ->  public/gallery/hackmind-hackathon.jpg

HOW TO ADD A PHOTO
------------------
1. Copy your image into this folder (public/gallery/).
2. Open src/data/gallery.ts and either:
     - match the filename to an entry that's already there, OR
     - add a new { src, caption, event, date, medal } block.
3. Save. The gallery updates automatically.

TIPS
----
- Filenames: lowercase, no spaces (use hyphens). e.g. commex-2026.jpg
- Formats: .jpg / .png / .webp all work. .webp is smallest.
- Any size works (the gallery is masonry-style and keeps each photo's
  natural shape). ~1200px on the long edge is a good sweet spot.
- Until a file exists, an elegant medal placeholder tile is shown in its
  place — so the section never looks broken.
- Click any photo on the site to open it full-size (lightbox).
