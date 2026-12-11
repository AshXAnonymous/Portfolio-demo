const symbols = {
  asterisk: 'M12 2.5 13.8 9.1 20.1 6.1 16.3 11.1 22 12 16.3 12.9 20.1 17.9 13.8 14.9 12 21.5 10.2 14.9 3.9 17.9 7.7 12.9 2 12 7.7 11.1 3.9 6.1 10.2 9.1Z',
  corner: 'M4.5 19.5v-15h15M8.5 4.5v4h-4',
  arrow: 'M4.5 19.5 19.5 4.5M8.5 4.5h11v11M15.5 4.5v4h4',
  frames: 'M6 3.5h14.5V17H6zM3.5 7H17v13.5H3.5z',
  crosshair: 'M12 2.5v6m0 7v6M2.5 12h6m7 0h6M10 10h4v4h-4z',
  monogram: 'M3.5 18.5v-13H12M3.5 11.5h6m5 7v-13h6m-6 6h5.5M9 20.5l5-17',
}

export default function BrandMark({ kind, size = 24, strokeWidth = 1.2, ...props }) {
  const filled = kind === 'asterisk'

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path
        d={symbols[kind]}
        pathLength="1"
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  )
}
