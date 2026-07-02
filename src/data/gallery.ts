export interface GalleryItem {
  /** Path to the image inside /public, e.g. '/gallery/photo.jpg'.
   *  Drop the file into public/gallery/ and list it here. */
  src: string
  /** Optional alt text for screen readers (not shown on screen). */
  alt?: string
  /** Intrinsic pixel size of the file — lets the browser reserve the right
   *  space before the image loads (prevents layout shift / CLS). */
  width?: number
  height?: number
}

/**
 * Achievement gallery — a clean photo wall. No captions: the achievements
 * themselves are described in the Honors section. Add, remove, or reorder
 * entries freely; each maps to a file in public/gallery/.
 */
export const gallery: GalleryItem[] = [
  { src: '/gallery/1773932772292.jpg', width: 1280, height: 853 },
  { src: '/gallery/1773933071573.jpg', width: 1280, height: 674 },
  { src: '/gallery/1778497367630.jpg', width: 1260, height: 919 },
  { src: '/gallery/1770608404382.jpg', width: 720, height: 1280 },
  { src: '/gallery/1778259928978.jpg', width: 1280, height: 857 },
]
