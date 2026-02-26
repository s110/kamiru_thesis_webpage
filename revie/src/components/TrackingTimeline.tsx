import { CheckCircle, Circle, Clock } from 'lucide-react'
import './TrackingTimeline.css'

export interface TrackingStep {
    id: number
    title: string
    description: string
    date: string
    status: 'completed' | 'current' | 'pending'
    image?: string
    imageAlt?: string
}

interface Props {
    steps: TrackingStep[]
    impactReport?: React.ReactNode
}

export default function TrackingTimeline({ steps, impactReport }: Props) {
    const getIcon = (status: string) => {
        switch (status) {
            case 'completed':
                return <CheckCircle size={24} className="timeline__icon timeline__icon--completed" />
            case 'current':
                return <Clock size={24} className="timeline__icon timeline__icon--current" />
            default:
                return <Circle size={24} className="timeline__icon timeline__icon--pending" />
        }
    }

    return (
        <div className="timeline">
            {steps.map((step, index) => (
                <div
                    key={step.id}
                    className={`timeline__step timeline__step--${step.status}`}
                    style={{ animationDelay: `${index * 0.12}s` }}
                >
                    <div className="timeline__marker">
                        {getIcon(step.status)}
                        {(index < steps.length - 1 || impactReport) && (
                            <div className={`timeline__line timeline__line--${step.status}`} />
                        )}
                    </div>
                    <div className="timeline__content glass-card">
                        <div className="timeline__header">
                            <h3 className="timeline__title">{step.title}</h3>
                            <span className="timeline__date">{step.date}</span>
                        </div>
                        <p className="timeline__description">{step.description}</p>
                        {step.image && (
                            <div className="timeline__image-wrapper">
                                <img
                                    src={step.image}
                                    alt={step.imageAlt || step.title}
                                    className="timeline__image"
                                    loading="lazy"
                                />
                            </div>
                        )}
                        {step.status === 'current' && (
                            <span className="timeline__badge">En proceso</span>
                        )}
                        {step.status === 'completed' && (
                            <span className="timeline__badge timeline__badge--done">Completado</span>
                        )}
                    </div>
                </div>
            ))}

            {/* Impact Report — rendered as a final node after the last step */}
            {impactReport && (
                <div
                    className="timeline__step timeline__step--report"
                    style={{ animationDelay: `${steps.length * 0.12}s` }}
                >
                    <div className="timeline__marker">
                        <CheckCircle size={24} className="timeline__icon timeline__icon--completed" />
                    </div>
                    <div className="timeline__content timeline__report glass-card">
                        {impactReport}
                    </div>
                </div>
            )}
        </div>
    )
}
