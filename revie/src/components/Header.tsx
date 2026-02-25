import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import './Header.css'

const navLinks = [
    { to: '/', label: 'Inicio' },
    { to: '/nosotros', label: 'Nosotros' },
    { to: '/donar', label: 'Donar Ropa' },
    { to: '/seguimiento', label: 'Seguimiento' },
]

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        setMenuOpen(false)
    }, [location])

    return (
        <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
            <div className="header__inner container">
                <Link to="/" className="header__logo">
                    <span className="header__logo-icon">♻</span>
                    <span className="header__logo-text">Revie</span>
                </Link>

                <nav className={`header__nav ${menuOpen ? 'header__nav--open' : ''}`}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`header__link ${location.pathname === link.to ? 'header__link--active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <Link to="/donar" className="btn btn-accent header__cta">
                        Dona Ahora
                    </Link>
                </nav>

                <button
                    className="header__toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Menú"
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </header>
    )
}
