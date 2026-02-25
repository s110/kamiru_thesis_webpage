import { Target, Leaf, Users, BookOpen, Lightbulb, Globe, Recycle, ShieldCheck } from 'lucide-react'
import './AboutUs.css'

const pillars = [
    {
        icon: <Recycle size={28} />,
        title: 'Economía Circular',
        desc: 'Alargamos el ciclo de vida de las prendas, transformando el modelo lineal de "usar y desechar" en uno regenerativo.',
    },
    {
        icon: <ShieldCheck size={28} />,
        title: 'Transparencia Total',
        desc: 'Cada donación es rastreable. Garantizamos que tu ropa llegue a quien la necesita con reportes verificables.',
    },
    {
        icon: <Users size={28} />,
        title: 'Impacto Social',
        desc: 'Profesionalizamos la labor de ONGs locales y conectamos comunidades que estaban desconectadas por la segregación espacial.',
    },
]

const teamMembers = [
    { name: 'Kamila Santiago Rodríguez', role: 'Investigadora Principal · Diseño Estratégico e Innovación', school: 'San Ignacio de Loyola — Escuela ISIL' },
]

export default function AboutUs() {
    return (
        <div className="about">
            {/* Hero */}
            <section className="about__hero section">
                <div className="about__hero-orb" />
                <div className="container">
                    <span className="hero__badge animate-fade-in-up">
                        <Target size={14} /> Sobre Nosotros
                    </span>
                    <h1 className="about__title animate-fade-in-up animate-delay-1">
                        Reconectando la solidaridad<br />
                        <span className="hero__title-accent">con quienes más la necesitan</span>
                    </h1>
                    <p className="about__lead animate-fade-in-up animate-delay-2">
                        Revie nace de una investigación académica sobre el impacto del fast fashion
                        y la desconexión logística entre el excedente textil de Lima Metropolitana
                        y las necesidades de abrigo en comunidades vulnerables de
                        San Juan de Miraflores.
                    </p>
                </div>
            </section>

            {/* Problem */}
            <section className="about__problem section">
                <div className="container">
                    <div className="about__problem-grid">
                        <div>
                            <h2 className="section-title">El Problema</h2>
                            <p className="about__text">
                                La industria del <strong>fast fashion</strong> genera más de <strong>92 millones de
                                    toneladas</strong> de residuos textiles al año. En Lima, existe una paradoja:
                                mientras miles de hogares acumulan ropa en desuso, comunidades en los asentamientos
                                humanos de Pamplona Alta carecen de vestimenta básica.
                            </p>
                            <p className="about__text">
                                La <strong>segregación espacial</strong>, las barreras de transporte y la
                                falta de canales confiables impiden que la voluntad solidaria se
                                convierta en acción. Las ONGs gestionan donaciones de forma manual
                                e ineficiente, sin tecnología que brinde trazabilidad.
                            </p>
                        </div>
                        <div className="about__problem-stats">
                            <div className="glass-card about__stat-card">
                                <Globe size={24} className="about__stat-icon" />
                                <span className="stats__value">10%</span>
                                <span className="stats__label">De emisiones de CO₂ globales provienen de la industria textil</span>
                            </div>
                            <div className="glass-card about__stat-card">
                                <Leaf size={24} className="about__stat-icon" />
                                <span className="stats__value">50%</span>
                                <span className="stats__label">De los encuestados no tienen tiempo para llevar su ropa a un punto de donación</span>
                            </div>
                            <div className="glass-card about__stat-card">
                                <BookOpen size={24} className="about__stat-icon" />
                                <span className="stats__value">55%</span>
                                <span className="stats__label">No conocen lugares seguros y confiables donde donar ropa</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solution */}
            <section className="about__solution section">
                <div className="container">
                    <h2 className="section-title">Nuestra Solución</h2>
                    <p className="section-subtitle">
                        Revie es una plataforma web que elimina las barreras entre donantes y
                        comunidades beneficiarias, optimizando la redistribución de recursos
                        textiles con transparencia y trazabilidad.
                    </p>
                    <div className="about__pillars">
                        {pillars.map((p, i) => (
                            <div key={i} className="glass-card about__pillar">
                                <div className="about__pillar-icon">{p.icon}</div>
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="about__mv section">
                <div className="container about__mv-grid">
                    <div className="glass-card about__mv-card">
                        <Lightbulb size={32} className="about__mv-icon" />
                        <h3>Nuestra Misión</h3>
                        <p>
                            Facilitar la donación de ropa a través de la tecnología, conectando
                            eficientemente a donantes con comunidades vulnerables de San Juan de
                            Miraflores y fomentando una cultura de economía circular.
                        </p>
                    </div>
                    <div className="glass-card about__mv-card">
                        <Target size={32} className="about__mv-icon" />
                        <h3>Nuestra Visión</h3>
                        <p>
                            Ser la plataforma líder de redistribución textil solidaria en Lima
                            Metropolitana, expandiendo el modelo a otros distritos y transformando
                            el excedente textil en un recurso social estratégico.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="about__team section">
                <div className="container">
                    <h2 className="section-title">Nuestro Equipo</h2>
                    <p className="section-subtitle">
                        El proyecto Revie nace de la investigación académica de nuestra fundadora.
                    </p>
                    <div className="about__team-grid">
                        {teamMembers.map((m, i) => (
                            <div key={i} className="glass-card about__member">
                                <div className="about__avatar">
                                    <Users size={36} />
                                </div>
                                <h3>{m.name}</h3>
                                <span className="about__role">{m.role}</span>
                                <span className="about__school">{m.school}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
