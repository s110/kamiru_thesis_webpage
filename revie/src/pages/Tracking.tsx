import { useState } from 'react'
import { Search, PackageSearch, FileBarChart, ShieldCheck, Leaf } from 'lucide-react'
import TrackingTimeline from '../components/TrackingTimeline'
import type { TrackingStep } from '../components/TrackingTimeline'
import './Tracking.css'

const mockTrackingData: Record<string, { donor: string; date: string; items: string; steps: TrackingStep[]; completed?: boolean }> = {
    'REV-ABC123': {
        donor: 'María García',
        date: '15 de febrero, 2025',
        items: '8 prendas (ropa de adulto, abrigos)',
        completed: false,
        steps: [
            { id: 1, title: 'Donación Registrada', description: 'La donación fue registrada exitosamente en la plataforma Revie.', date: '15 Feb 2025', status: 'completed' },
            { id: 2, title: 'Recojo Coordinado', description: 'Se confirmó la fecha de recojo con el donante. Unidad de transporte asignada.', date: '16 Feb 2025', status: 'completed' },
            {
                id: 3,
                title: 'Prendas Recogidas',
                description: 'Las prendas fueron recogidas exitosamente del domicilio del donante en Miraflores.',
                date: '18 Feb 2025',
                status: 'completed',
                image: '/tracking/tracking_1_recojo.jpg',
                imageAlt: 'Recojo de prendas del domicilio de María García',
            },
            { id: 4, title: 'Clasificación y Control de Calidad', description: 'Las prendas están siendo clasificadas por tipo, talla y estado. Se verifica la calidad de cada prenda.', date: '19 Feb 2025', status: 'current' },
            { id: 5, title: 'Distribución a la Comunidad', description: 'Las prendas serán distribuidas a familias de Pamplona Alta, San Juan de Miraflores.', date: 'Pendiente', status: 'pending' },
            { id: 6, title: 'Entrega Confirmada', description: 'Se generará un reporte de impacto con evidencia de la entrega exitosa.', date: 'Pendiente', status: 'pending' },
        ],
    },
    'REV-XYZ789': {
        donor: 'Carlos López',
        date: '10 de febrero, 2025',
        items: '12 prendas (ropa de niño, zapatos)',
        completed: true,
        steps: [
            { id: 1, title: 'Donación Registrada', description: 'La donación fue registrada exitosamente en la plataforma Revie.', date: '10 Feb 2025', status: 'completed' },
            { id: 2, title: 'Recojo Coordinado', description: 'Se confirmó la fecha de recojo con el donante.', date: '11 Feb 2025', status: 'completed' },
            {
                id: 3,
                title: 'Prendas Recogidas',
                description: 'Las prendas fueron recogidas del domicilio del donante en Surco.',
                date: '13 Feb 2025',
                status: 'completed',
                image: '/tracking/tracking_2_recojo.jpg',
                imageAlt: 'Recojo de prendas del domicilio de Carlos López',
            },
            {
                id: 4,
                title: 'Clasificación y Control de Calidad',
                description: 'Las prendas fueron clasificadas y aprobadas para distribución. 12 de 12 prendas aptas.',
                date: '14 Feb 2025',
                status: 'completed',
                image: '/tracking/tracking_2_clasificacion.jpg',
                imageAlt: 'Prendas clasificadas por tipo y talla',
            },
            { id: 5, title: 'Distribución a la Comunidad', description: 'Las prendas fueron entregadas a 4 familias de la zona de Pamplona Alta.', date: '17 Feb 2025', status: 'completed' },
            {
                id: 6,
                title: 'Entrega Confirmada',
                description: '¡Entrega exitosa! Las prendas fueron recibidas con éxito por las familias beneficiarias.',
                date: '17 Feb 2025',
                status: 'completed',
                image: '/tracking/tracking_2_entrega.jpg',
                imageAlt: 'Entrega de prendas a familias de Pamplona Alta',
            },
        ],
    },
}

// Impact report component for completed donations
function ImpactReport({ donor, items }: { donor: string; items: string }) {
    return (
        <>
            <div className="report__header">
                <FileBarChart size={22} className="report__header-icon" />
                <span className="report__title">Reporte de Impacto</span>
            </div>

            <div className="report__grid">
                <div className="report__metric">
                    <span className="report__metric-value">4</span>
                    <span className="report__metric-label">Familias beneficiadas</span>
                </div>
                <div className="report__metric">
                    <span className="report__metric-value">12</span>
                    <span className="report__metric-label">Prendas entregadas</span>
                </div>
                <div className="report__metric">
                    <span className="report__metric-value">~6 kg</span>
                    <span className="report__metric-label">Residuo textil evitado</span>
                </div>
            </div>

            <div className="report__details">
                <div className="report__detail-row">
                    <span className="report__detail-label">Donante</span>
                    <span className="report__detail-value">{donor}</span>
                </div>
                <div className="report__detail-row">
                    <span className="report__detail-label">Prendas donadas</span>
                    <span className="report__detail-value">{items}</span>
                </div>
                <div className="report__detail-row">
                    <span className="report__detail-label">Zona de entrega</span>
                    <span className="report__detail-value">Pamplona Alta, SJM</span>
                </div>
                <div className="report__detail-row">
                    <span className="report__detail-label">ONG gestora</span>
                    <span className="report__detail-value">Asociación Revie</span>
                </div>
                <div className="report__detail-row">
                    <span className="report__detail-label">Estado final</span>
                    <span className="report__detail-value" style={{ color: 'var(--color-primary-light)' }}>✓ Completado</span>
                </div>
            </div>

            <div className="report__footer">
                <ShieldCheck size={16} className="report__footer-icon" />
                <span>Verificado por Revie — Transparencia y trazabilidad garantizada</span>
            </div>
            <div className="report__footer" style={{ marginTop: '4px' }}>
                <Leaf size={16} className="report__footer-icon" />
                <span>Esta donación evitó ~18 kg de CO₂ equivalente en emisiones textiles</span>
            </div>
        </>
    )
}

export default function Tracking() {
    const [searchId, setSearchId] = useState('')
    const [result, setResult] = useState<typeof mockTrackingData[string] | null>(null)
    const [notFound, setNotFound] = useState(false)
    const [searched, setSearched] = useState(false)

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        const trimmed = searchId.trim().toUpperCase()
        if (mockTrackingData[trimmed]) {
            setResult(mockTrackingData[trimmed])
            setNotFound(false)
        } else {
            setResult(null)
            setNotFound(true)
        }
        setSearched(true)
    }

    return (
        <div className="tracking">
            {/* Hero */}
            <section className="tracking__hero section">
                <div className="tracking__hero-orb" />
                <div className="container">
                    <span className="hero__badge animate-fade-in-up">
                        <PackageSearch size={14} /> Seguimiento
                    </span>
                    <h1 className="tracking__title animate-fade-in-up animate-delay-1">
                        Rastrea tu<br />
                        <span className="hero__title-accent">donación en tiempo real</span>
                    </h1>
                    <p className="tracking__lead animate-fade-in-up animate-delay-2">
                        Ingresa tu código de seguimiento para ver exactamente dónde está tu
                        donación en la cadena de distribución.
                    </p>

                    <form className="tracking__search animate-fade-in-up animate-delay-3" onSubmit={handleSearch}>
                        <div className="tracking__search-box">
                            <Search size={20} className="tracking__search-icon" />
                            <input
                                type="text"
                                placeholder="Ingresa tu código (Ej: REV-ABC123)"
                                value={searchId}
                                onChange={e => setSearchId(e.target.value)}
                                className="tracking__search-input"
                            />
                            <button type="submit" className="btn btn-accent tracking__search-btn">
                                Buscar
                            </button>
                        </div>
                    </form>

                    {/* Demo codes */}
                    <div className="tracking__demo animate-fade-in-up animate-delay-4">
                        <span>Prueba con: </span>
                        <button className="tracking__demo-code" onClick={() => { setSearchId('REV-ABC123') }}>
                            REV-ABC123
                        </button>
                        <button className="tracking__demo-code" onClick={() => { setSearchId('REV-XYZ789') }}>
                            REV-XYZ789
                        </button>
                    </div>
                </div>
            </section>

            {/* Results */}
            {searched && (
                <section className="tracking__results section">
                    <div className="container">
                        {notFound ? (
                            <div className="tracking__not-found glass-card">
                                <PackageSearch size={48} className="tracking__nf-icon" />
                                <h3>Código no encontrado</h3>
                                <p>
                                    No encontramos una donación con el código "<strong>{searchId.toUpperCase()}</strong>".
                                    Verifica que el código sea correcto o prueba con uno de los códigos de ejemplo.
                                </p>
                            </div>
                        ) : result && (
                            <div className="tracking__found">
                                <div className="tracking__info glass-card">
                                    <div className="tracking__info-row">
                                        <span className="tracking__info-label">Donante</span>
                                        <span className="tracking__info-value">{result.donor}</span>
                                    </div>
                                    <div className="tracking__info-row">
                                        <span className="tracking__info-label">Fecha de Registro</span>
                                        <span className="tracking__info-value">{result.date}</span>
                                    </div>
                                    <div className="tracking__info-row">
                                        <span className="tracking__info-label">Prendas</span>
                                        <span className="tracking__info-value">{result.items}</span>
                                    </div>
                                </div>

                                <h2 className="tracking__timeline-title">Recorrido de la Donación</h2>
                                <TrackingTimeline
                                    steps={result.steps}
                                    impactReport={
                                        result.completed
                                            ? <ImpactReport donor={result.donor} items={result.items} />
                                            : undefined
                                    }
                                />
                            </div>
                        )}
                    </div>
                </section>
            )}

            {/* Supply Chain Info */}
            {!searched && (
                <section className="tracking__info-section section">
                    <div className="container">
                        <h2 className="section-title">Cadena de Trazabilidad</h2>
                        <p className="section-subtitle">
                            Cada donación pasa por un proceso de 6 etapas que garantizan la
                            transparencia y el correcto destino de tus prendas.
                        </p>
                        <div className="tracking__chain">
                            {[
                                { num: '01', label: 'Registro', desc: 'El donante registra su donación en la plataforma.' },
                                { num: '02', label: 'Coordinación', desc: 'Se agenda el recojo con una unidad de transporte.' },
                                { num: '03', label: 'Recojo', desc: 'Las prendas son recogidas del domicilio del donante.' },
                                { num: '04', label: 'Clasificación', desc: 'Se categorizan por tipo, talla y estado de conservación.' },
                                { num: '05', label: 'Distribución', desc: 'Las prendas llegan a las comunidades de SJM.' },
                                { num: '06', label: 'Confirmación', desc: 'Se genera un reporte de impacto para el donante.' },
                            ].map((step, i) => (
                                <div key={i} className="tracking__chain-step glass-card">
                                    <span className="tracking__chain-num">{step.num}</span>
                                    <h3>{step.label}</h3>
                                    <p>{step.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    )
}
