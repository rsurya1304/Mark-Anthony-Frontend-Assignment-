import { User } from 'lucide-react'
import { useStore } from '../store/useStore'

function UserProfile() {
  const user = useStore((state) => state.user)
  const categories = useStore((state) => state.categories)

  return (
    <section className="widget profile-widget">
      <div className="avatar" aria-hidden="true">
        <User size={34} />
      </div>
      <div className="profile-widget__content">
        <p className="widget-label">Profile</p>
        <h2>{user?.name}</h2>
        <p className="profile-widget__handle">@{user?.username}</p>
        <div className="profile-widget__details">
          <span>{user?.email}</span>
          <span>{user?.mobile}</span>
        </div>
        <div className="chip-list">
          {categories.map((category) => (
            <span className="chip" key={category}>
              {category}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default UserProfile
