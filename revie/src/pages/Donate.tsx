import { useState } from 'react'
import { Send, Package, CheckCircle, MapPin, Phone, User, Shirt } from 'lucide-react'
import './Donate.css'

interface DonationForm {
    nombre: string
    email: string
    telefono: string
    distrito: string
    direccion: string
    tipoPrenda: string
    cantidad: string
    estado: string
    descripcion: string
    fechaPreferida: string
}

const initialForm: DonationForm = {
    nombre: '',
    email: '',
    telefono: '',
    distrito: '',
    direccion: '',
    tipoPrenda: '',
    cantidad: '',
    estado: '',
    descripcion: '',
    fechaPreferida: '',
}

const clothingTypes = [
    'Ropa de adulto',
    'Ropa de niño',
    'Ropa de bebé',
    'Abrigos y chaquetas',
    'Zapatos y calzado',
    'Ropa deportiva',
    'Ropa interior (nueva)',
    'Accesorios (gorros, bufandas)',
    'Otro',
]

const conditions = [
    'Nuevo (sin usar)',
    'Muy bueno (poco uso)',
    'Bueno (uso moderado)',
    'Aceptable (uso visible pero funcional)',
]

export default function Donate() {
    const [form, setForm] = useState<DonationForm>(initialForm)
    const [submitted, setSubmitted] = useState(false)
    const [trackingId, setTrackingId] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        // Generate mock tracking ID
        const id = 'REV-' + Date.now().toString(36).toUpperCase().slice(-6)
        setTrackingId(id)
        setSubmitted(true)
    }

    if (submitted) {
        return (
            <div className="donate">
                <section className="donate__success section">
                    <div className="container">
                        <div className="donate__success-card glass-card">
                            <CheckCircle size={64} className="donate__success-icon" />
                            <h2>¡Donación Registrada!</h2>
                            <p>Gracias por tu generosidad, <strong>{form.nombre}</strong>.</p>
                            <p>Tu donación ha sido registrada exitosamente.</p>
                            <div className="donate__tracking-box glass-card">
                                <span className="donate__tracking-label">Tu código de seguimiento:</span>
                                <span className="donate__tracking-id">{trackingId}</span>
                                <span className="donate__tracking-hint">
                                    Guarda este código para rastrear el estado de tu donación en la sección de Seguimiento.
                                </span>
                            </div>
                            <div className="donate__success-actions">
                                <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm(initialForm) }}>
                                    Realizar Otra Donación
                                </button>
                                <a href="/seguimiento" className="btn btn-outline">
                                    Ir a Seguimiento
                                </a>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        )
    }

    return (
        <div className="donate">
            {/* Hero */}
            <section className="donate__hero section">
                <div className="donate__hero-orb" />
                <div className="container">
                    <span className="hero__badge animate-fade-in-up">
                        <Shirt size={14} /> Donar Ropa
                    </span>
                    <h1 className="donate__title animate-fade-in-up animate-delay-1">
                        Tu ropa puede<br />
                        <span className="hero__title-accent">cambiar una vida</span>
                    </h1>
                    <p className="donate__lead animate-fade-in-up animate-delay-2">
                        Completa el formulario y coordinamos el recojo gratuito de tus prendas.
                        Es fácil, seguro y transparente.
                    </p>
                </div>
            </section>

            {/* Form */}
            <section className="donate__form-section section">
                <div className="container">
                    <form className="donate__form" onSubmit={handleSubmit}>
                        <div className="donate__form-grid">
                            {/* Personal Info */}
                            <div className="donate__form-panel glass-card">
                                <h2 className="donate__panel-title">
                                    <User size={20} /> Tus Datos
                                </h2>

                                <div className="form-group">
                                    <label htmlFor="nombre">Nombre Completo</label>
                                    <input type="text" id="nombre" name="nombre" value={form.nombre} onChange={handleChange} placeholder="Ej: María García" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Correo Electrónico</label>
                                    <input type="email" id="email" name="email" value={form.email} onChange={handleChange} placeholder="tu@email.com" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="telefono">Teléfono / WhatsApp</label>
                                    <input type="tel" id="telefono" name="telefono" value={form.telefono} onChange={handleChange} placeholder="+51 999 999 999" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="distrito">Distrito</label>
                                    <input type="text" id="distrito" name="distrito" value={form.distrito} onChange={handleChange} placeholder="Ej: Miraflores, Surco, San Isidro" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="direccion">Dirección de Recojo</label>
                                    <input type="text" id="direccion" name="direccion" value={form.direccion} onChange={handleChange} placeholder="Ej: Av. Larco 1234, Dept. 501" required />
                                </div>
                            </div>

                            {/* Donation Details */}
                            <div className="donate__form-panel glass-card">
                                <h2 className="donate__panel-title">
                                    <Package size={20} /> Detalles de la Donación
                                </h2>

                                <div className="form-group">
                                    <label htmlFor="tipoPrenda">Tipo de Prenda</label>
                                    <select id="tipoPrenda" name="tipoPrenda" value={form.tipoPrenda} onChange={handleChange} required>
                                        <option value="">Selecciona una opción</option>
                                        {clothingTypes.map((type) => (
                                            <option key={type} value={type}>{type}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="cantidad">Cantidad Aproximada</label>
                                    <input type="text" id="cantidad" name="cantidad" value={form.cantidad} onChange={handleChange} placeholder="Ej: 5 prendas, 1 bolsa" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="estado">Estado de las Prendas</label>
                                    <select id="estado" name="estado" value={form.estado} onChange={handleChange} required>
                                        <option value="">Selecciona una opción</option>
                                        {conditions.map((c) => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="descripcion">Descripción Adicional (opcional)</label>
                                    <textarea id="descripcion" name="descripcion" value={form.descripcion} onChange={handleChange} placeholder="Describe brevemente las prendas que deseas donar..." />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="fechaPreferida">Fecha Preferida de Recojo</label>
                                    <input type="date" id="fechaPreferida" name="fechaPreferida" value={form.fechaPreferida} onChange={handleChange} required />
                                </div>
                            </div>
                        </div>

                        <div className="donate__submit">
                            <button type="submit" className="btn btn-accent donate__submit-btn">
                                <Send size={18} /> Registrar Donación
                            </button>
                            <p className="donate__disclaimer">
                                <MapPin size={14} /> El recojo es gratuito y se coordina dentro de Lima Metropolitana.
                                <br />
                                <Phone size={14} /> Te contactaremos para confirmar la fecha y hora del recojo.
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    )
}
