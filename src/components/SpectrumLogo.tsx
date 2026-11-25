import markUrl from '../assets/spectrum-mark.png'
import markOnDarkUrl from '../assets/spectrum-mark-on-dark.png'
import lockupDarkUrl from '../assets/spectrum-lockup-dark.png'
import lockupLightUrl from '../assets/spectrum-lockup-light.png'

interface SpectrumMarkProps {
  className?: string
  onDark?: boolean
  decorative?: boolean
}

export function SpectrumMark({
  className = 'h-16 w-auto',
  onDark = false,
  decorative = false,
}: SpectrumMarkProps) {
  return (
    <img
      src={onDark ? markOnDarkUrl : markUrl}
      alt={decorative ? '' : 'Spectrum logo'}
      aria-hidden={decorative || undefined}
      className={`shrink-0 object-contain ${className}`}
      draggable={false}
    />
  )
}

interface SpectrumLogoProps {
  light?: boolean
  compact?: boolean
  className?: string
}

export function SpectrumLogo({
  light = false,
  compact = false,
  className = '',
}: SpectrumLogoProps) {
  return (
    <img
      src={light ? lockupLightUrl : lockupDarkUrl}
      alt="Spectrum logo"
      className={`w-auto shrink-0 object-contain ${compact ? 'h-9 sm:h-10' : 'h-11 sm:h-12'} ${className}`}
      draggable={false}
    />
  )
}
