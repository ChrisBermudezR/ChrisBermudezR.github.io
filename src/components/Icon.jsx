// Íconos sencillos en SVG (no necesitan librerías externas).
const paths = {
  mail: 'M4 6h16v12H4z M4 7l8 6 8-6',
  github:
    'M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21',
  linkedin: 'M4 9h4v11H4z M6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z M11 9h4v2c.6-1.2 2-2.2 4-2.2 3 0 3.5 2 3.5 4.6V20h-4v-6c0-1.4-.3-2.6-1.8-2.6S15 12.6 15 14v6h-4z',
  scholar: 'M12 3 2 9l10 6 10-6z M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5',
  orcid: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z M8 10v7 M8 7v.01 M11 8h3a4.5 4.5 0 0 1 0 9h-3z',
  researchgate: 'M4 4h16v16H4z M8 16V8h3a2 2 0 0 1 0 4H8 M11 12l3 4',
  gitlab: 'm12 21-9-7 2-9 3 7h8l3-7 2 9z',
  code: 'm8 6-6 6 6 6 M16 6l6 6-6 6 M14 4l-4 16',
  map: 'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z M9 4v14 M15 6v14',
  leaf: 'M5 21c0-9 5-15 16-16-1 11-7 16-16 16z M5 21 14 12',
  wave: 'M2 8c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2 M2 13c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2 M2 18c3 0 3-2 5-2s2 2 5 2 3-2 5-2 2 2 5 2',
  chat: 'M4 5h16v11H8l-4 4z',
  download: 'M12 4v11 M7 10l5 5 5-5 M5 20h14',
  link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1 M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  close: 'M6 6l12 12 M18 6 6 18',
  arrow: 'M5 12h14 M13 6l6 6-6 6',
  back: 'M19 12H5 M11 6l-6 6 6 6',
  pin: 'M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z M12 9v.01',
}

export default function Icon({ name, size = 20, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name] || paths.link} />
    </svg>
  )
}
