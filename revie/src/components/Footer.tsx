import { Link } from 'react-router-dom'
import { Heart, MapPin, Mail } from 'lucide-react'
import './Footer.css'

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer__glow" />
            <div className="container footer__inner">
                <div className="footer__brand">
                    <div className="footer__logo">
                        <span className="footer__logo-icon">♻</span>
                        <span className="footer__logo-text">Revie</span>
                    </div>
                    <p className="footer__tagline">
                        Transformando la donación de ropa en un acto de impacto real
                        para las comunidades de San Juan de Miraflores.
                    </p>
                </div>

                <div className="footer__links">
                    <h4>Navegación</h4>
                    <Link to="/">Inicio</Link>
                    <Link to="/nosotros">Nosotros</Link>
                    <Link to="/donar">Donar Ropa</Link>
                    <Link to="/seguimiento">Seguimiento</Link>
                </div>

                <div className="footer__links">
                    <h4>Contacto</h4>
                    <span><MapPin size={14} /> San Juan de Miraflores, Lima</span>
                    <span><Mail size={14} /> contacto@revie.pe</span>
                </div>
            </div>

            <div className="footer__bottom container">
                <p>
                    © 2025 Revie. Hecho con <Heart size={14} className="footer__heart" /> en Lima, Perú.
                </p>
            </div>
        </footer>
    )
}
