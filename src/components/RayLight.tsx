import './RayLight.css'

interface RayLightProps {
  className?: string
  type?: 'primary' | 'secondary'
}

export default function RayLight({ className = '', type = 'primary' }: RayLightProps) {
  const typeClass = type === 'secondary' ? 'ray-light-secondary' : 'ray-light'

  return (
    <div
      className={`absolute rounded-full ${typeClass} ${className}`}
    />
  )
}
