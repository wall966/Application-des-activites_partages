import { createContext, useContext } from 'react'
import type { Comment, Notification, Passion, Post, User } from './data'

/** État partagé de l'application tant que l'API n'existe pas (tout est perdu au rechargement). */
export type MockStore = {
  currentUser: User
  users: User[]
  getUser: (username: string) => User | undefined
  getPassion: (slug: string) => Passion | undefined
  /** Passions que l'utilisateur connecté partage avec `user`. */
  sharedPassions: (user: User) => Passion[]

  posts: Post[]
  toggleLike: (id: number) => void
  addPost: (post: Pick<Post, 'passion' | 'body' | 'hasPhoto' | 'photoUrl'>) => Post
  updatePost: (id: number, body: string) => void
  deletePost: (id: number) => void

  comments: Comment[]
  addComment: (postId: number, body: string) => void
  updateComment: (id: number, body: string) => void
  deleteComment: (id: number) => void

  following: Set<string>
  toggleFollow: (username: string) => void
  followers: string[]

  blocked: Set<string>
  block: (username: string) => void
  unblock: (username: string) => void

  notifications: Notification[]
  markAllRead: () => void

  updateProfile: (changes: Partial<Pick<User, 'name' | 'bio' | 'city' | 'passions'>>) => void
}

export const MockStoreContext = createContext<MockStore | null>(null)

export function useStore() {
  const store = useContext(MockStoreContext)
  if (!store) throw new Error('useStore doit être utilisé dans <MockStoreProvider>')
  return store
}
