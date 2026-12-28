/** Longueur maximale du texte d'un post et d'un commentaire (à aligner avec la validation Laravel). */
export const POST_MAX_LENGTH = 500
export const COMMENT_MAX_LENGTH = 500

/** Photo d'un post : 10 Mo max, JPEG/PNG/WebP (cahier des charges). */
export const PHOTO_MAX_BYTES = 10 * 1024 * 1024
export const PHOTO_TYPES = ['image/jpeg', 'image/png', 'image/webp']
