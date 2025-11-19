/**
 * Generate blur placeholder data URLs for images
 * This improves perceived performance during image loading
 */

export const shimmer = (w: number, h: number) => `
<svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <defs>
    <linearGradient id="g">
      <stop stop-color="#E8E5DC" offset="20%" />
      <stop stop-color="#F0EDE4" offset="50%" />
      <stop stop-color="#E8E5DC" offset="70%" />
    </linearGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="#E8E5DC" />
  <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
  <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"  />
</svg>`

export const toBase64 = (str: string) =>
  typeof window === 'undefined'
    ? Buffer.from(str).toString('base64')
    : window.btoa(str)

/**
 * Generate a blur placeholder for poster images (A4 aspect ratio: 210/297)
 */
export const getPosterBlurDataURL = () =>
  `data:image/svg+xml;base64,${toBase64(shimmer(210, 297))}`

/**
 * Generate a blur placeholder for any aspect ratio
 */
export const getBlurDataURL = (width: number, height: number) =>
  `data:image/svg+xml;base64,${toBase64(shimmer(width, height))}`
