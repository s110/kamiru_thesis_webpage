import { CheckCircle, Circle, Clock } from 'lucide-react'
import './TrackingTimeline.css'

export interface TrackingStep {
    id: number
    title: string
    description: string
    date: string
    status: 'completed' | 'current' | 'pending'
}

interface Props {
    steps: TrackingStep[]
}

export default function TrackingTimeline({ steps }: Props) {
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
                        {index < steps.length - 1 && (
                            <div className={`timeline__line timeline__line--${step.status}`} />
                        )}
                    </div>
                    <div className="timeline__content glass-card">
                        <div className="timeline__header">
                            <h3 className="timeline__title">{step.title}</h3>
                            <span className="timeline__date">{step.date}</span>
                        </div>
                        <p className="timeline__description">{step.description}</p>
                        {step.status === 'current' && (
                            <span className="timeline__badge">En proceso</span>
                        )}
                        {step.status === 'completed' && (
                            <span className="timeline__badge timeline__badge--done">Completado</span>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}
