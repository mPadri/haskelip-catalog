type GamepadIconProps = {
  className?: string
}

export function GamepadIcon({ className }: GamepadIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 64 64"
    >
      <path d="M16 18h32c8.8 0 16 7.6 16 17 0 11.4-7.6 18-14.9 18-5 0-7.6-2.7-10.6-5.4-1.9-1.7-3.6-3.1-5.5-3.1h-2c-1.9 0-3.6 1.4-5.5 3.1C22.5 50.3 19.9 53 14.9 53 7.6 53 0 46.4 0 35c0-9.4 7.2-17 16-17Zm2.5 9.5v4h-4a2.5 2.5 0 0 0 0 5h4v4a2.5 2.5 0 0 0 5 0v-4h4a2.5 2.5 0 0 0 0-5h-4v-4a2.5 2.5 0 0 0-5 0Zm28.5-.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z" />
    </svg>
  )
}
