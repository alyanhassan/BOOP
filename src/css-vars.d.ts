import 'react'

/* CSS custom properties (--c, --pc, --t …) in inline style objects */
declare module 'react' {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined
  }
}
