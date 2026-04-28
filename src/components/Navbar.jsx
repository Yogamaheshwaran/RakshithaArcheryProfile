const navItems = [
  { id: 'about', label: 'About' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'videos', label: 'Videos' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'sponsorship', label: 'Sponsorship' },
  { id: 'contact', label: 'Contact' },
]

function Navbar() {
  return (
    <header className="navbar">
      <a href="#hero" className="brand">
        Archery Profile
      </a>
      <nav>
        {navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  )
}

export default Navbar
