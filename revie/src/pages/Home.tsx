import { Link } from 'react-router-dom'
import { ArrowRight, Recycle, Truck, Users, ShieldCheck, Package, Heart } from 'lucide-react'
import './Home.css'

const stats = [
    { value: '92M+', label: 'Toneladas de residuos textiles al año en el mundo' },
    { value: '78%', label: 'De limeños dispuestos a donar ropa' },
    { value: '88%', label: 'Consideran que los puntos de donación están lejos' },
]

const features = [
    {
        icon: <Truck size={32} />,
        title: 'Recojo Gratuito',
        description: 'Coordinamos el recojo de tus prendas directamente desde tu hogar, sin costo alguno.',
    },
    {
        icon: <ShieldCheck size={32} />,
        title: 'Trazabilidad Total',
        description: 'Sigue el recorrido de tu donación en tiempo real, desde tu casa hasta la comunidad beneficiaria.',
    },
    {
        icon: <Recycle size={32} />,
        title: 'Economía Circular',
        description: 'Cada prenda donada extiende su vida útil, reduciendo residuos y el impacto del fast fashion.',
    },
    {
        icon: <Users size={32} />,
        title: 'Impacto Comunitario',
        description: 'Tus donaciones llegan a familias de San Juan de Miraflores que más lo necesitan.',
    },
]

const howItWorks = [
    { step: '01', title: 'Registra tu Donación', desc: 'Completa el formulario con los detalles de las prendas que deseas donar.' },
    { step: '02', title: 'Coordinamos el Recojo', desc: 'Nuestro equipo agenda una fecha y hora para recoger las prendas en tu domicilio.' },
    { step: '03', title: 'Clasificación y Revisión', desc: 'Las prendas son clasificadas según tipo, talla y estado por nuestro equipo.' },
    { step: '04', title: 'Entrega a Comunidades', desc: 'Las prendas llegan a familias de comunidades vulnerables en San Juan de Miraflores.' },
]

export default function Home() {
    return (
        <div className="home">
            {/* Hero */}
            <section className="hero">
                <div className="hero__bg-orb hero__bg-orb--1" />
                <div className="hero__bg-orb hero__bg-orb--2" />
                <div className="container hero__content">
                    <div className="hero__text">
                        <span className="hero__badge animate-fade-in-up">
                            <Recycle size={14} /> Economía Circular en Acción
                        </span>
                        <h1 className="hero__title animate-fade-in-up animate-delay-1">
                            Dona tu ropa,<br />
                            <span className="hero__title-accent">transforma vidas</span>
                        </h1>
                        <p className="hero__description animate-fade-in-up animate-delay-2">
                            Conectamos donantes con comunidades vulnerables de San Juan de Miraflores.
                            Tu ropa en desuso se convierte en abrigo y esperanza para quienes más lo necesitan.
                        </p>
                        <div className="hero__actions animate-fade-in-up animate-delay-3">
                            <Link to="/donar" className="btn btn-accent">
                                <Heart size={18} /> Donar Ahora
                            </Link>
                            <Link to="/seguimiento" className="btn btn-outline">
                                Rastrear Donación <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                    <div className="hero__visual animate-fade-in-up animate-delay-4">
                        <div className="hero__card glass-card">
                            <Package size={48} className="hero__card-icon" />
                            <h3>+500</h3>
                            <p>Prendas redistribuidas</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="stats section">
                <div className="container">
                    <div className="stats__grid">
                        {stats.map((stat, i) => (
                            <div key={i} className="stats__item glass-card">
                                <span className="stats__value">{stat.value}</span>
                                <span className="stats__label">{stat.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="features section">
                <div className="container">
                    <h2 className="section-title">¿Por qué Revie?</h2>
                    <p className="section-subtitle">
                        Eliminamos las barreras que impiden donar: la falta de tiempo, la lejanía
                        de los puntos de acopio y la desconfianza sobre el destino de tus prendas.
                    </p>
                    <div className="features__grid">
                        {features.map((f, i) => (
                            <div key={i} className="features__card glass-card">
                                <div className="features__icon">{f.icon}</div>
                                <h3>{f.title}</h3>
                                <p>{f.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="how section">
                <div className="container">
                    <h2 className="section-title">¿Cómo Funciona?</h2>
                    <p className="section-subtitle">
                        Un proceso simple y transparente de principio a fin.
                    </p>
                    <div className="how__grid">
                        {howItWorks.map((item, i) => (
                            <div key={i} className="how__step glass-card">
                                <span className="how__number">{item.step}</span>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="cta section">
                <div className="container">
                    <div className="cta__card glass-card">
                        <h2>¿Listo para hacer la diferencia?</h2>
                        <p>
                            Tu ropa puede cambiar la vida de una familia en San Juan de Miraflores.
                            El proceso es gratuito, seguro y transparente.
                        </p>
                        <Link to="/donar" className="btn btn-accent">
                            <Heart size={18} /> Comenzar a Donar
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
