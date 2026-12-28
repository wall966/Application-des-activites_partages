import { Link, NavLink, Outlet, useNavigate } from 'react-router'
import { Logo } from '../components/brand/Logo'
import { Avatar } from '../components/ui/Avatar'
import { BellIcon, CompassIcon, HomeIcon, PlusIcon, SearchIcon, UsersIcon } from '../components/ui/icons'
import { useStore } from '../mocks/store'
import styles from './AppLayout.module.css'

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.navLink} ${styles.active}` : styles.navLink

const bottomClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? `${styles.bottomLink} ${styles.bottomActive}` : styles.bottomLink

function Badge({ count }: { count: number }) {
  if (count === 0) return null
  return (
    <span className={styles.badge}>
      {count}
      <span className="visually-hidden"> non lues</span>
    </span>
  )
}

export function AppLayout() {
  const navigate = useNavigate()
  const { currentUser, notifications } = useStore()
  const unreadNotifications = notifications.filter((n) => !n.read).length
  const profilePath = `/profil/${currentUser.username}`

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const q = new FormData(event.currentTarget).get('q')?.toString().trim()
    navigate(q ? `/decouvrir?q=${encodeURIComponent(q)}` : '/decouvrir')
  }

  return (
    <>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to="/" className={styles.brand} aria-label="Accueil">
            <Logo />
          </Link>

          {/* Desktop */}
          <nav className={styles.desktopNav} aria-label="Navigation principale">
            <NavLink to="/" end className={navClass}>
              Accueil
            </NavLink>
            <NavLink to="/decouvrir" className={navClass}>
              Découvrir
            </NavLink>
            <NavLink to="/notifications" className={navClass}>
              Notifications <Badge count={unreadNotifications} />
            </NavLink>
          </nav>

          <form className={styles.search} role="search" onSubmit={handleSearch}>
            <label htmlFor="search" className="visually-hidden">
              Rechercher
            </label>
            <input
              id="search"
              name="q"
              type="search"
              className={styles.searchInput}
              placeholder="Rechercher une personne, une passion…"
            />
          </form>

          {/* Mobile et tablette : icônes à la place de la barre de recherche */}
          <div className={styles.iconActions}>
            <Link to="/decouvrir" className={styles.iconButton} aria-label="Rechercher">
              <SearchIcon />
            </Link>
            <Link to="/notifications" className={`${styles.iconButton} ${styles.bell}`} aria-label="Notifications">
              <BellIcon />
              <Badge count={unreadNotifications} />
            </Link>
          </div>

          <Link to="/publier" className={styles.publish}>
            Publier
          </Link>
          <Link to={profilePath} className={styles.desktopAvatar} aria-label="Mon profil">
            <Avatar name={currentUser.name} tone={currentUser.avatarTone} />
          </Link>
        </div>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <nav className={styles.bottomNav} aria-label="Navigation principale (mobile)">
        <NavLink to="/" end className={bottomClass}>
          <HomeIcon />
          <span className={styles.bottomLabel}>Accueil</span>
        </NavLink>
        <NavLink to="/decouvrir" className={bottomClass} aria-label="Découvrir">
          <CompassIcon />
        </NavLink>
        <Link to="/publier" className={styles.bottomPublish} aria-label="Publier">
          <PlusIcon width="24" height="24" />
        </Link>
        <NavLink to="/abonnements" className={bottomClass} aria-label="Abonnements">
          <UsersIcon />
        </NavLink>
        <NavLink to={profilePath} className={bottomClass} aria-label="Mon profil">
          <Avatar name={currentUser.name} tone={currentUser.avatarTone} />
        </NavLink>
      </nav>
    </>
  )
}
