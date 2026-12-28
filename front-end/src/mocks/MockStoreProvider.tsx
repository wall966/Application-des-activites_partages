import { useCallback, useMemo, useState, type ReactNode } from 'react'
import {
  currentUsername,
  followers,
  initialComments,
  initialFollowing,
  initialNotifications,
  initialPosts,
  passions,
  users as initialUsers,
  type Comment,
  type Post,
  type User,
} from './data'
import { MockStoreContext, type MockStore } from './store'

const passionsBySlug = new Map(passions.map((p) => [p.slug, p]))
const now = () => new Date().toISOString()

function toggleInSet(set: Set<string>, value: string) {
  const next = new Set(set)
  if (next.has(value)) next.delete(value)
  else next.add(value)
  return next
}

export function MockStoreProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(initialUsers)
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [comments, setComments] = useState<Comment[]>(initialComments)
  const [following, setFollowing] = useState(() => new Set(initialFollowing))
  const [blocked, setBlocked] = useState(() => new Set<string>())
  const [notifications, setNotifications] = useState(initialNotifications)

  const currentUser = users.find((u) => u.username === currentUsername)!
  const getUser = useCallback((username: string) => users.find((u) => u.username === username), [users])
  const getPassion = useCallback((slug: string) => passionsBySlug.get(slug), [])
  const sharedPassions = useCallback(
    (user: User) =>
      user.passions.filter((slug) => currentUser.passions.includes(slug)).map((slug) => passionsBySlug.get(slug)!),
    [currentUser],
  )

  const store = useMemo<MockStore>(
    () => ({
      currentUser,
      users,
      getUser,
      getPassion,
      sharedPassions,

      posts,
      toggleLike: (id) =>
        setPosts((current) =>
          current.map((p) =>
            p.id === id ? { ...p, likedByMe: !p.likedByMe, likes: p.likes + (p.likedByMe ? -1 : 1) } : p,
          ),
        ),
      addPost: (input) => {
        const post: Post = {
          ...input,
          id: Math.max(0, ...posts.map((p) => p.id)) + 1,
          author: currentUsername,
          publishedAt: now(),
          likes: 0,
          likedByMe: false,
        }
        setPosts((current) => [post, ...current])
        return post
      },
      updatePost: (id, body) =>
        setPosts((current) => current.map((p) => (p.id === id ? { ...p, body, editedAt: now() } : p))),
      deletePost: (id) => {
        setPosts((current) => current.filter((p) => p.id !== id))
        setComments((current) => current.filter((c) => c.postId !== id))
      },

      comments,
      addComment: (postId, body) =>
        setComments((current) => [
          ...current,
          { id: Math.max(0, ...current.map((c) => c.id)) + 1, postId, author: currentUsername, body, publishedAt: now() },
        ]),
      updateComment: (id, body) =>
        setComments((current) => current.map((c) => (c.id === id ? { ...c, body, editedAt: now() } : c))),
      deleteComment: (id) => setComments((current) => current.filter((c) => c.id !== id)),

      following,
      toggleFollow: (username) => setFollowing((current) => toggleInSet(current, username)),
      followers,

      blocked,
      block: (username) => {
        setBlocked((current) => new Set(current).add(username))
        setFollowing((current) => {
          const next = new Set(current)
          next.delete(username)
          return next
        })
      },
      unblock: (username) =>
        setBlocked((current) => {
          const next = new Set(current)
          next.delete(username)
          return next
        }),

      notifications,
      markAllRead: () => setNotifications((current) => current.map((n) => ({ ...n, read: true }))),

      updateProfile: (changes) =>
        setUsers((current) => current.map((u) => (u.username === currentUsername ? { ...u, ...changes } : u))),
    }),
    [currentUser, users, getUser, getPassion, sharedPassions, posts, comments, following, blocked, notifications],
  )

  return <MockStoreContext.Provider value={store}>{children}</MockStoreContext.Provider>
}
