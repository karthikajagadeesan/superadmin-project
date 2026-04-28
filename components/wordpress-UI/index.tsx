'use client'

import { GridEntry } from './types'
import WPLayout1 from './WPLayout1'
import WPLayout2 from './WPLayout2'
import WPLayout3 from './WPLayout3'
import WPLayout4 from './WPLayout4'

interface WPLayoutProps {
  entries: GridEntry[]
}

export default function WPLayout({ entries }: WPLayoutProps) {
  if (!entries || entries.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[300px]">
        <p className="text-gray-400">No entries found for this grid.</p>
      </div>
    )
  }

  const layout = entries[0].layout

  switch (layout) {
    case 1:  return <WPLayout1 entries={entries} />
    case 2:  return <WPLayout2 entries={entries} />
    case 3:  return <WPLayout3 entries={entries} />
    case 4:  return <WPLayout4 entries={entries} />
    default: return <WPLayout1 entries={entries} />
  }
}

// Named re-exports
export { default as WPLayout1 }   from './WPLayout1'
export { default as WPLayout2 }   from './WPLayout2'
export { default as WPLayout3 }   from './WPLayout3'
export { default as WPLayout4 }   from './WPLayout4'
export { default as WPPopup }     from './WPPopup'
export { default as WPVideoCard } from './WPVideoCard'
export type { GridEntry, PopupState, LayoutType } from './types'
