import type { CSSProperties } from 'react'
import Face from './Face'
import Wordmark from './Wordmark'
import './Pack.css'

export interface Recipe { id: string; name: string; color: string; face: string; price: string; bits: string }

export const RECIPES: Recipe[] = [
  { id: 'beef', name: 'Sunday\nRoast', color: 'var(--chili)', face: 'var(--mustard)', price: '£2.10', bits: 'Beef · carrot · peas · brown rice' },
  { id: 'chicken', name: 'Yard\nBird', color: 'var(--mustard)', face: 'var(--chili)', price: '£1.90', bits: 'Chicken · sweet potato · spinach' },
  { id: 'salmon', name: 'Dock\nDay', color: 'var(--peach)', face: 'var(--forest)', price: '£2.40', bits: 'Salmon · potato · green beans' },
  { id: 'turkey', name: 'Gobble\nGold', color: 'var(--sage)', face: 'var(--peach)', price: '£2.00', bits: 'Turkey · pumpkin · lentils' },
]

/** Recipe pouch, drawn in CSS. The Boop dog on the badge watches the cursor. */
export default function Pack({ recipe = RECIPES[0], width = 260, className = '', style }: { recipe?: Recipe; width?: number | string; className?: string; style?: CSSProperties }) {
  return (
    <div className={`pack ${className}`} style={{ '--pc': recipe.color, '--fc': recipe.face, width, ...style }}>
      <div className="pack__seal" />
      <Wordmark className="pack__wm" follow />
      <p className="pack__name">{recipe.name}</p>
      <p className="pack__sub">Cooked fresh<br />500 g · keeps 2 weeks</p>
      <div className="pack__badge"><Face width="78%" mood="happy" /></div>
    </div>
  )
}
