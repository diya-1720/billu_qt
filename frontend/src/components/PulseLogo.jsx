/**
 * Custom bespoke SVG mark for Pulse:
 * A clean seismograph pulse waveform inside an architectural rounded frame.
 */
export default function PulseLogo({ inverted = false, subtitle = 'Issue Intelligence' }) {
  const titleColor = inverted ? '#F6F5F1' : '#14171A'
  const subColor = inverted ? '#9CA3AF' : '#6B7280'

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="9"
          fill={inverted ? '#20242A' : '#14171A'}
          stroke={inverted ? '#323842' : '#14171A'}
          strokeWidth="1.5"
        />
        <path
          d="M6.5 19.5H11.5L14.2 12L17.8 25L21 15.5L23.2 19.5H29.5"
          stroke="#F6F5F1"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="28.5" cy="9.5" r="2.6" fill="#D9482B" />
      </svg>

      <div style={{ lineHeight: 1.15 }}>
        <div
          style={{
            fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: '1.12rem',
            fontWeight: 800,
            letterSpacing: '-0.035em',
            color: titleColor,
            display: 'flex',
            alignItems: 'baseline',
            gap: 4,
          }}
        >
          <span>pulse</span>
          <span style={{ color: '#D9482B' }}>.</span>
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.68rem', fontWeight: 500, color: subColor }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  )
}
