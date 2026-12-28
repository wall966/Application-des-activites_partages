/*
 * Données factices, en attendant l'API Laravel.
 * Les types servent de proposition pour le contrat d'API (à valider avec le back).
 */
import type { AvatarTone } from '../components/ui/Avatar'

export type PassionKind = 'interet' | 'experience' | 'valeur'
export type PassionTone = 'sky' | 'ochre' | 'white' | 'peach'

export type Passion = {
  slug: string
  name: string
  kind: PassionKind
  /** Couleur de la pastille / du fond associé à la passion. */
  tone: PassionTone
}

export type User = {
  username: string
  name: string
  avatarTone: AvatarTone
  bio: string
  city: string
  passions: string[] // slugs
  followers: number
  following: number
}

export type Post = {
  id: number
  author: string // username
  passion: string // slug
  body: string
  hasPhoto: boolean
  /** Aperçu local de la photo choisie (en vrai : URL R2 renvoyée par l'API). */
  photoUrl?: string
  publishedAt: string // ISO 8601
  editedAt?: string
  likes: number
  likedByMe: boolean
}

export type Comment = {
  id: number
  postId: number
  author: string // username
  body: string
  publishedAt: string
  editedAt?: string
}

export type Notification = {
  id: number
  type: 'like' | 'comment' | 'follow'
  from: string // username
  postId?: number
  createdAt: string
  read: boolean
}

const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString()

export const passions: Passion[] = [
  // Intérêts
  { slug: 'randonnee', name: 'Randonnée', kind: 'interet', tone: 'sky' },
  { slug: 'ceramique', name: 'Céramique', kind: 'interet', tone: 'ochre' },
  { slug: 'jazz', name: 'Jazz', kind: 'interet', tone: 'white' },
  { slug: 'photo', name: 'Photo', kind: 'interet', tone: 'peach' },
  { slug: 'cuisine', name: 'Cuisine', kind: 'interet', tone: 'ochre' },
  { slug: 'escalade', name: 'Escalade', kind: 'interet', tone: 'sky' },
  { slug: 'lecture', name: 'Lecture', kind: 'interet', tone: 'peach' },
  // Expériences
  { slug: 'tour-du-monde', name: 'Tour du monde', kind: 'experience', tone: 'sky' },
  { slug: 'reconversion', name: 'Reconversion', kind: 'experience', tone: 'ochre' },
  { slug: 'parentalite', name: 'Parentalité', kind: 'experience', tone: 'peach' },
  // Valeurs
  { slug: 'ecologie', name: 'Écologie', kind: 'valeur', tone: 'sky' },
  { slug: 'entraide', name: 'Entraide', kind: 'valeur', tone: 'ochre' },
  { slug: 'curiosite', name: 'Curiosité', kind: 'valeur', tone: 'peach' },
]

export const passionKinds: { kind: PassionKind; label: string }[] = [
  { kind: 'interet', label: 'Intérêts' },
  { kind: 'experience', label: 'Expériences' },
  { kind: 'valeur', label: 'Valeurs' },
]

/** Nombre de nouveaux posts par passion depuis la dernière visite. */
export const newPostsByPassion: Record<string, number> = {
  randonnee: 12,
  ceramique: 5,
  jazz: 8,
  photo: 6,
}

export const passionOfTheWeek = 'randonnee'

export const currentUsername = 'alex'

export const users: User[] = [
  {
    username: 'alex',
    name: 'Alex Fontaine',
    avatarTone: 'navy',
    bio: 'Marcheur du dimanche, apprenti potier et fan de jazz manouche.',
    city: 'Lyon',
    passions: ['randonnee', 'ceramique', 'jazz', 'photo', 'ecologie', 'curiosite'],
    followers: 48,
    following: 3,
  },
  {
    username: 'karim',
    name: 'Karim Benali',
    avatarTone: 'sky',
    bio: 'Toujours partant pour un sommet au lever du soleil.',
    city: 'Grenoble',
    passions: ['randonnee', 'escalade', 'photo', 'ecologie'],
    followers: 210,
    following: 87,
  },
  {
    username: 'lea',
    name: 'Léa Martin',
    avatarTone: 'ochre',
    bio: 'Céramiste amatrice, trois mois de tour et beaucoup de bols ratés.',
    city: 'Lyon',
    passions: ['ceramique', 'cuisine', 'reconversion', 'entraide'],
    followers: 95,
    following: 64,
  },
  {
    username: 'nora',
    name: 'Nora Petit',
    avatarTone: 'peach',
    bio: 'Contrebassiste, organisatrice de jams le jeudi soir.',
    city: 'Villeurbanne',
    passions: ['jazz', 'lecture', 'curiosite'],
    followers: 132,
    following: 120,
  },
  {
    username: 'sofia',
    name: 'Sofia Diaz',
    avatarTone: 'sky',
    bio: 'Photo argentique, randos et ateliers terre.',
    city: 'Annecy',
    passions: ['randonnee', 'ceramique', 'photo', 'tour-du-monde'],
    followers: 76,
    following: 58,
  },
  {
    username: 'theo',
    name: 'Théo Nguyen',
    avatarTone: 'peach',
    bio: 'Pianiste du dimanche, je photographie les concerts.',
    city: 'Lyon',
    passions: ['jazz', 'photo', 'cuisine'],
    followers: 54,
    following: 71,
  },
  {
    username: 'ines',
    name: 'Inès Amrani',
    avatarTone: 'ochre',
    bio: 'Je marche, je modèle, je recommence.',
    city: 'Chambéry',
    passions: ['randonnee', 'ceramique', 'entraide'],
    followers: 39,
    following: 45,
  },
  {
    username: 'marc',
    name: 'Marc Leroy',
    avatarTone: 'navy',
    bio: 'Photographe de rue le week-end.',
    city: 'Lyon',
    passions: ['photo', 'lecture'],
    followers: 301,
    following: 150,
  },
]

/** Comptes suivis au départ par l'utilisateur connecté. */
export const initialFollowing = ['karim', 'lea', 'nora', 'marc']

/** Comptes qui suivent l'utilisateur connecté. */
export const followers = ['karim', 'lea', 'sofia', 'ines']

export const initialPosts: Post[] = [
  {
    id: 1,
    author: 'karim',
    passion: 'randonnee',
    body: 'Lever de soleil au sommet ce matin. Qui est partant pour dimanche ?',
    hasPhoto: true,
    publishedAt: hoursAgo(1),
    likes: 24,
    likedByMe: false,
  },
  {
    id: 2,
    author: 'lea',
    passion: 'ceramique',
    body: 'Trois mois de cours et enfin un bol qui tient debout.',
    hasPhoto: true,
    publishedAt: hoursAgo(3),
    likes: 12,
    likedByMe: false,
  },
  {
    id: 3,
    author: 'nora',
    passion: 'jazz',
    body: 'Jam session jeudi soir au caveau, on cherche encore un contrebassiste !',
    hasPhoto: false,
    publishedAt: hoursAgo(5),
    likes: 31,
    likedByMe: false,
  },
  {
    id: 4,
    author: 'marc',
    passion: 'photo',
    body: 'Premier essai en argentique, assez fier du grain.',
    hasPhoto: true,
    publishedAt: hoursAgo(26),
    likes: 18,
    likedByMe: false,
  },
  {
    id: 5,
    author: 'alex',
    passion: 'randonnee',
    body: 'Boucle du lac terminée en 4 h, les genoux s’en souviendront.',
    hasPhoto: true,
    publishedAt: hoursAgo(50),
    likes: 9,
    likedByMe: false,
  },
  {
    id: 6,
    author: 'alex',
    passion: 'jazz',
    body: 'Quelqu’un connaît un bon club pour débuter l’impro à Lyon ?',
    hasPhoto: false,
    publishedAt: hoursAgo(120),
    likes: 4,
    likedByMe: false,
  },
  {
    id: 7,
    author: 'sofia',
    passion: 'photo',
    body: 'Pellicule développée : la lumière d’hiver sur le lac, enfin.',
    hasPhoto: true,
    publishedAt: hoursAgo(8),
    likes: 15,
    likedByMe: false,
  },
  {
    id: 8,
    author: 'theo',
    passion: 'jazz',
    body: 'Concert de ce soir : trois rappels, salle comble.',
    hasPhoto: true,
    publishedAt: hoursAgo(10),
    likes: 22,
    likedByMe: false,
  },
]

export const initialComments: Comment[] = [
  { id: 1, postId: 1, author: 'lea', body: 'Magnifique ! Je suis partante.', publishedAt: hoursAgo(0.8) },
  { id: 2, postId: 1, author: 'alex', body: 'Dimanche ça me va, départ à quelle heure ?', publishedAt: hoursAgo(0.5) },
  { id: 3, postId: 1, author: 'karim', body: '6 h 30 au parking, on vise le sommet pour 8 h.', publishedAt: hoursAgo(0.3) },
  { id: 4, postId: 2, author: 'nora', body: 'Bravo, il est très beau.', publishedAt: hoursAgo(2) },
  { id: 5, postId: 5, author: 'karim', body: 'Belle boucle, je la note.', publishedAt: hoursAgo(40) },
]

export const initialNotifications: Notification[] = [
  { id: 1, type: 'comment', from: 'karim', postId: 5, createdAt: hoursAgo(0.4), read: false },
  { id: 2, type: 'follow', from: 'sofia', createdAt: hoursAgo(2), read: false },
  { id: 3, type: 'like', from: 'lea', postId: 5, createdAt: hoursAgo(6), read: false },
  { id: 4, type: 'like', from: 'ines', postId: 6, createdAt: hoursAgo(30), read: true },
  { id: 5, type: 'follow', from: 'ines', createdAt: hoursAgo(72), read: true },
]
