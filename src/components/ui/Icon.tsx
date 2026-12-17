const paths = {
  arrow: 'M7 17 17 7M8 7h9v9',
  down: 'M12 4v11m-5-4 5 5 5-5M5 20h14',
  menu: 'M4 8h16M4 16h16',
  close: 'M6 6l12 12M18 6 6 18',
  up: 'M12 19V5m-6 6 6-6 6 6',
  mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
  code: 'm8 8-4 4 4 4m8-8 4 4-4 4M14 5l-4 14',
  layers: 'm12 4 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5',
  tool: 'M4 7h10m4 0h2M4 17h2m4 0h10M14 4v6M8 14v6',
} as const

export type IconName = keyof typeof paths

export function Icon({ name, className = 'size-4' }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
