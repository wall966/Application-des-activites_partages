import { useParams } from 'react-router'

export function ProfilePage() {
  const { username } = useParams()
  return <h1>Profil de {username}</h1>
}
