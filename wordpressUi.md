# WordPress UI → Next.js Conversion Guide

> **GitHub Source:** [https://github.com/karthikajagadeesan/test-wordpress](https://github.com/karthikajagadeesan/test-wordpress)
> **Destination:** `app/(main)/wordpress-UI` + `components/wordpress-UI`
>
> All component logic is ported 1-to-1 from the source files listed in each section.
> If any doubt about source code, refer directly to the GitHub repo above.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Source File Reference Map](#2-source-file-reference-map)
3. [How to Clone & Read the Source](#3-how-to-clone--read-the-source)
4. [Folder Structure to Create](#4-folder-structure-to-create)
5. [Types & Data Interfaces](#5-types--data-interfaces)
6. [Shared CSS — globals.css additions](#6-shared-css--globalscss-additions)
7. [Component: index.tsx — Layout Router](#7-component-indextsx--layout-router)
8. [Component: WPLayout1 — Tilted Fan Grid](#8-component-wplayout1--tilted-fan-grid)
9. [Component: WPLayout2 — Accordion Slider](#9-component-wplayout2--accordion-slider)
10. [Component: WPLayout3 — Offset Grid Swiper](#10-component-wplayout3--offset-grid-swiper)
11. [Component: WPLayout4 — Info Card Grid](#11-component-wplayout4--info-card-grid)
12. [Component: WPPopup — Detail Modal](#12-component-wppopup--detail-modal)
13. [Component: WPVideoCard — Hover Video Card](#13-component-wpvideocard--hover-video-card)
14. [Page: app/(main)/wordpress-UI/page.tsx](#14-page-appmainwordpress-uipagetsx)
15. [Mock Data for Development](#15-mock-data-for-development)
16. [Package Dependencies](#16-package-dependencies)
17. [Supabase Integration](#17-supabase-integration)

---

## 1. Project Overview

### What the WordPress Plugin Does

This is the **S22 Grid Video Plugin** — a WordPress shortcode plugin that displays a grid of person/testimonial cards. Each card shows:

- A person's **photo** (image)
- On hover → transitions to a **video** (fade out image, fade in + autoplay video)
- On click → opens a **popup modal** with full name, profession, bio, style tags, and the video

### 4 Layout Variants (source: `view.php`)

| Layout | PHP Function | CSS Class | Behavior |
|--------|-------------|-----------|----------|
| 1 | `s22_layout_master()` | `s22_master` | Tilted fan grid — odd cards rotate +1.18°, even −2°. Hover flips direction + scale. Mobile: Swiper slider |
| 2 | `s22_layout_master2()` | `s22_master2` | Accordion/expand slider — active card expands wide, others compress. Left title panel |
| 3 | `s22_layout_master3()` | `s22_master3` | Offset stagger grid Swiper with patterned vertical translateY offsets. Mobile: Swiper slider |
| 4 | `s22_layout_master4()` | `s22_master4` | 4-col × 2-row slick grid. Varying card heights. Name + profession below each card |

### Data Model (from `activation.php` — `s22_grid_data` table)

```
foring_id   — group identifier (all cards in one grid share this)
layout      — 1 | 2 | 3 | 4
s_title     — section heading
s_cont      — section description
name        — person's name
profession  — person's job title
content     — bio/description text
style       — pipe-separated tags  e.g. "Yoga|Pilates|Mindfulness"
image_id    — WordPress attachment ID → resolves to image URL
video_id    — WordPress attachment ID → resolves to video URL
c_order     — display order (ASC)
```

> In the Next.js conversion, `image_id` and `video_id` are replaced by `image_url` and `video_url` — Supabase stores resolved URLs directly, not WordPress attachment IDs.

### License Check Flow (source: `license.php`)

WordPress cron runs `license_check()` every 2 minutes → POSTs `{ license_key, site_url, plugin_name }` to the validation endpoint → saves `status` in WordPress option `s22_license_status` → `s22_is_licensed()` returns `true` if status is `'valid'`.

**Next.js equivalent:** `app/api/license/validate/route.ts` (defined in the Architecture Guide).

---

## 2. Source File Reference Map

| GitHub File | What It Contains | Next.js Destination |
|-------------|-----------------|---------------------|
| `view.php` | All 4 layout render functions + shortcode handler | `components/wordpress-UI/WPLayout1–4.tsx` |
| `assets/style.css` | All frontend CSS for layouts + popup | `globals.css` additions |
| `assets/script.js` | Hover-video, popup jQuery, Swiper init, offset pattern | `WPVideoCard.tsx`, `WPPopup.tsx`, `WPLayout3.tsx` |
| `activation.php` | DB table `s22_grid_data` schema | Reference only — Supabase handles DB |
| `license.php` | License validation cron + `s22_is_licensed()` | `app/api/license/validate/route.ts` |
| `admin.php` | WP Admin UI: listing, add/edit form, license page | `components/plugin/` (Super Admin panel — separate) |
| `assets/admin.css` | Admin panel styling | `components/plugin/` styles (separate) |
| `assets/admin.js` | Admin panel jQuery: media uploader, add/remove person | `components/plugin/` (separate) |
| `function.php` | Plugin bootstrap: enqueue scripts, require files | Not converted — Next.js handles asset loading natively |

> **Scope of this guide:** Only `view.php`, `assets/style.css`, and `assets/script.js` are converted here.
> Admin files (`admin.php`, `admin.css`, `admin.js`) belong in `components/plugin/` per the Architecture Guide.

---

## 3. How to Clone & Read the Source

Before writing any component code, clone the repository locally and read the relevant source files directly. Do not guess at the PHP or JS logic — read it.

### Step 1 — Clone the repository

```bash
git clone https://github.com/karthikajagadeesan/test-wordpress.git
cd test-wordpress
```

### Step 2 — Read the files in this order

Read each file before converting it. The order below matches the dependency chain:

```
1. assets/style.css     → understand all CSS classes before writing JSX
2. view.php             → understand HTML structure and layout logic
3. assets/script.js     → understand all JS behaviour to port to React state
4. activation.php       → understand the DB schema (reference only)
5. license.php          → understand validation flow (reference only)
```

### Step 3 — Key things to note while reading

**In `view.php`:**
- Each layout function (`s22_layout_master`, `s22_layout_master2`, etc.) outputs plain HTML. Map each HTML element directly to JSX.
- Card attributes (`data-name`, `data-cont`, `data-style`, `data-prof`, `data-video`) are used by the popup JS to populate the modal. In React, pass these as props instead.
- The grouping logic in `s22_layout_master3()` determines how cards are arranged into Swiper slides — port this grouping to a plain JS function in `WPLayout3.tsx`.

**In `assets/script.js`:**
- The hover video block (`mouseenter`/`mouseleave`) maps directly to `WPVideoCard.tsx` state handlers.
- The popup open/close/navigation logic (`updatePopupFromIndex`, click handlers) maps to `WPPopup.tsx`.
- `applyOffsetPattern()` defines the vertical `translateY` values for Layout 3 — port this function verbatim.
- Layout 2 navigation (`prevSlide`, `nextSlide`) uses array rotation — port to `useState` in `WPLayout2.tsx`.
- Layout 4 uses Slick carousel with `slidesToShow: 4, rows: 2` — replace with a plain pagination state (8 cards per page).

**In `assets/style.css`:**
- Do not rename any class. Components reference class names exactly as they appear in the source CSS.
- All CSS is pasted into `globals.css` as-is (see Section 6).

### Step 4 — Map PHP variables to React props

| PHP / jQuery | React equivalent |
|---|---|
| `$data['name']` echo in PHP | `entry.name` prop |
| `$(this).data('name')` in JS | `entry.name` prop passed to `WPPopup` |
| `$('.s22_popup').addClass('show')` | `visible` state + conditional class |
| `popupVideo.attr('src', video).get(0).play()` | `videoRef.current.src = ...; videoRef.current.play()` |
| `$('.cont').scrollTop(0)` | `contentRef.current.querySelector('.cont').scrollTop = 0` |

---

## 4. Folder Structure to Create

```
components/
└── wordpress-UI/
    ├── index.tsx          ← Layout router + re-exports
    ├── WPLayout1.tsx      ← Tilted fan grid (Layout 1)
    ├── WPLayout2.tsx      ← Accordion slider (Layout 2)
    ├── WPLayout3.tsx      ← Offset stagger swiper (Layout 3)
    ├── WPLayout4.tsx      ← Info card grid (Layout 4)
    ├── WPPopup.tsx        ← Modal popup (shared by all layouts)
    ├── WPVideoCard.tsx    ← Single card with hover-video effect
    ├── mockData.ts        ← Dev data (replace with Supabase query later)
    └── types.ts           ← Shared TypeScript interfaces

app/
└── (main)/
    └── wordpress-UI/
        └── page.tsx       ← Page: renders layout, handles ?embed=1 and ?layout=

public/
└── wordpress-ui/
    └── images/
        ├── solution22.gif
        ├── formbg.jpg
        ├── Composition.gif
        ├── Remove.gif
        ├── add.gif
        ├── bin.gif
        └── edit.gif
```

---

## 5. Types & Data Interfaces

**File: `components/wordpress-UI/types.ts`**

```typescript
export interface GridEntry {
  id?: string
  foring_id: string | number
  layout: 1 | 2 | 3 | 4
  s_title: string
  s_cont: string
  name: string
  profession: string
  content: string
  style: string          // pipe-separated: "Yoga|Pilates|Mindfulness"
  image_url: string      // resolved URL (not WP attachment ID)
  video_url: string      // resolved URL (not WP attachment ID)
  c_order: number
}

export interface PopupState {
  isOpen: boolean
  currentIndex: number
}

export type LayoutType = 1 | 2 | 3 | 4
```

---

## 6. Shared CSS — globals.css additions

> **Source:** `assets/style.css` in the GitHub repo.
> Copy the entire contents of `assets/style.css` and append it to your project's `globals.css`.
> Do **not** rename any class — components reference them by exact name from the source.

The CSS covers the following sections (read `assets/style.css` for the full content):

- `.sec_title` — shared section heading and description styles
- `.s22_master` — Layout 1 tilted fan grid, card rotation, hover transforms
- `.s22_popup` — popup modal panel, overlay, nav buttons, close button
- `.s22_master2` — Layout 2 accordion slider, active card expansion
- `.s22_master3` — Layout 3 offset swiper, navigation arrows, slide aspect ratios
- `.s22_master4` — Layout 4 info card grid, name/profession text below cards
- Mobile responsive breakpoints for all layouts

### Google Fonts

The source plugin loads these fonts via `function.php` → `wp_enqueue_style`. Add the equivalent to `app/layout.tsx` inside `<head>`:

```html
<link
  href="https://fonts.googleapis.com/css2?family=Teko:wght@400;700&family=Vazirmatn:wght@400;500&display=swap"
  rel="stylesheet"
/>
```

---

## 7. Component: index.tsx — Layout Router

**File: `components/wordpress-UI/index.tsx`**

Reads `entries[0].layout` and renders the correct layout component. Acts as the single entry point for the page.

```tsx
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
```

---

## 8. Component: WPLayout1 — Tilted Fan Grid

**File: `components/wordpress-UI/WPLayout1.tsx`**

**Source to read first:** `s22_layout_master()` function in `view.php` + `.s22_master` block in `assets/style.css` + hover video block in `assets/script.js`.

**What to port:**
- The `s22_row` div containing `s22_col` cards — map to JSX directly
- Odd/even card rotation is handled by CSS (`.s22_col:nth-child(odd/even)`) — no JS needed
- Mobile slider: the `s22_slider_wrapper` section in the PHP output — replace Swiper with `useState` + `transform: translateX`
- Popup is triggered on card click — pass `onClick` to `WPVideoCard`

```tsx
'use client'

import { useState } from 'react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

export default function WPLayout1({ entries }: Props) {
  const [popupIndex, setPopupIndex] = useState<number | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)

  const title       = entries[0]?.s_title
  const description = entries[0]?.s_cont

  return (
    <section className="s22_master">
      {/* Section Title */}
      <div className="sec_title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {/* Desktop: Tilted Fan Grid — d_t_v hidden on mobile via CSS */}
      <div className="s22_master">
        <div className="s22_row d_t_v">
          {entries.map((entry, idx) => (
            <WPVideoCard
              key={entry.id ?? idx}
              entry={entry}
              index={idx}
              className="s22_col deck_grid popvideo"
              onClick={() => setPopupIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* Mobile: simple slider — s22_slider_wrapper hidden on desktop via CSS */}
      <div className="s22_slider_wrapper">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${currentSlide * 50}%)` }}
          >
            {entries.map((entry, idx) => (
              <div
                key={entry.id ?? idx}
                className="swiper-slide s22_col flex-shrink-0 w-1/2 px-2"
              >
                <WPVideoCard
                  entry={entry}
                  index={idx}
                  className="s22_image"
                  onClick={() => setPopupIndex(idx)}
                />
              </div>
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide(s => Math.max(0, s - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >‹</button>
          <button
            onClick={() => setCurrentSlide(s => Math.min(entries.length - 2, s + 1))}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >›</button>
        </div>
      </div>

      {popupIndex !== null && (
        <WPPopup
          entries={entries}
          currentIndex={popupIndex}
          onClose={() => setPopupIndex(null)}
          onNavigate={setPopupIndex}
        />
      )}
    </section>
  )
}
```

---

## 9. Component: WPLayout2 — Accordion Slider

**File: `components/wordpress-UI/WPLayout2.tsx`**

**Source to read first:** `s22_layout_master2()` in `view.php` + `.s22_master2` in `assets/style.css` + the `View 2` navigation block at the end of `assets/script.js` (`prevSlide`, `nextSlide`, `cardOrder` rotation logic).

**What to port:**
- Left panel: title + description (`sec_title`) and right panel: accordion card row (`s22_row`)
- Active card gets `data-active="true"` → CSS expands it to `flex: 0 0 450px`
- `prevSlide()`: moves the last card to the front of the array
- `nextSlide()`: moves the first card to the back of the array
- Max 6 cards visible at once (matches CSS `nth-child(n+7)` hiding rule)

```tsx
'use client'

import { useState } from 'react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

export default function WPLayout2({ entries }: Props) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [cardOrder, setCardOrder] = useState(() => entries.map((_, i) => i))
  const [popupIndex, setPopupIndex] = useState<number | null>(null)

  const title       = entries[0]?.s_title
  const description = entries[0]?.s_cont

  // Prev: bring last card to front — matches prevSlide() in script.js
  const handlePrev = () => {
    setCardOrder(prev => {
      const next = [...prev]
      const last = next.pop()!
      next.unshift(last)
      return next
    })
  }

  // Next: move first card to back — matches nextSlide() in script.js
  const handleNext = () => {
    setCardOrder(prev => {
      const next = [...prev]
      const first = next.shift()!
      next.push(first)
      return next
    })
  }

  const visibleOrder = cardOrder.slice(0, 6)

  return (
    <section className="s22_master2">
      {/* Left: Title Panel */}
      <div className="sec_title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {/* Right: Accordion slider */}
      <div className="s22_master2_slider relative" style={{ width: '100%' }}>
        <div className="s22_row">
          {visibleOrder.map((entryIdx, pos) => {
            const entry    = entries[entryIdx]
            const isActive = pos === activeIndex
            return (
              <WPVideoCard
                key={entry.id ?? entryIdx}
                entry={entry}
                index={entryIdx}
                className={`s22_col${isActive ? ' popvideo' : ''}`}
                dataActive={isActive}
                onClick={() => {
                  setActiveIndex(pos)
                  setPopupIndex(entryIdx)
                }}
              />
            )
          })}
        </div>

        <div className="carousel__nav">
          <button onClick={handlePrev} aria-label="Previous">←</button>
          <button onClick={handleNext} aria-label="Next">→</button>
        </div>
      </div>

      {popupIndex !== null && (
        <WPPopup
          entries={entries}
          currentIndex={popupIndex}
          onClose={() => setPopupIndex(null)}
          onNavigate={setPopupIndex}
        />
      )}
    </section>
  )
}
```

---

## 10. Component: WPLayout3 — Offset Grid Swiper

**File: `components/wordpress-UI/WPLayout3.tsx`**

**Source to read first:** `s22_layout_master3()` in `view.php` + `applyOffsetPattern()` in `assets/script.js` + Swiper init block (`new Swiper('.maingridlists', ...)`) in `assets/script.js`.

**What to port:**
- `applyOffsetPattern()` → plain JS function `getOffsetPattern()` — returns array of `translateY` pixel values
- Grouping pattern from `view.php` (`[1,2,1,1,1,2,1]` for >8 entries, `[1,1]` for ≤8) → `groupEntries()` function
- Swiper `autoplay: { delay: 4000 }` → `useEffect` interval
- `swiper-button-prev` / `swiper-button-next` → styled `<button>` elements with state handlers
- Mobile slider: same pattern as Layout 1

```tsx
'use client'

import { useState, useEffect } from 'react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

// Ported from applyOffsetPattern() in assets/script.js
function getOffsetPattern(total: number): number[] {
  return total <= 8 ? [-30, 30, 0, -30, 30] : [0, 30, 0, -30, 0]
}

// Ported from s22_layout_master3() grouping logic in view.php
function groupEntries(entries: GridEntry[]): GridEntry[][] {
  const total   = entries.length
  const pattern = total > 8 ? [1, 2, 1, 1, 1, 2, 1] : [1, 1]
  const groups: GridEntry[][] = []
  let i = 0, patIdx = 0
  while (i < total) {
    const count = pattern[patIdx % pattern.length]
    groups.push(entries.slice(i, i + count))
    i += count
    patIdx++
  }
  return groups
}

export default function WPLayout3({ entries }: Props) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [popupIndex,   setPopupIndex]   = useState<number | null>(null)

  const title        = entries[0]?.s_title
  const description  = entries[0]?.s_cont
  const hasGridGap   = entries.length > 8
  const isCenter     = entries.length <= 6
  const groups       = groupEntries(entries)
  const offsetPattern = getOffsetPattern(entries.length)
  const maxSlide     = Math.max(0, groups.length - 7)

  // Auto-advance — matches Swiper autoplay: { delay: 4000 } in script.js
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(s => (s >= maxSlide ? 0 : s + 1))
    }, 4000)
    return () => clearInterval(timer)
  }, [maxSlide])

  return (
    <section className="s22_master3">
      <div className="sec_title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {/* Desktop: Offset stagger grid */}
      <div className="s22_master3_slider maingridlists relative overflow-hidden">
        <div
          className={`swiper-wrapper ${isCenter ? 'gridlists centerlist' : 'gridlists'} flex transition-transform duration-300`}
          style={{ transform: `translateX(-${currentSlide * (100 / 7)}%)` }}
        >
          {groups.map((group, slideIdx) => {
            const posInView = slideIdx - currentSlide
            const offsetPx  =
              posInView >= 0 && posInView < 7
                ? (offsetPattern[posInView % offsetPattern.length] ?? 0)
                : 0

            return (
              <div
                key={slideIdx}
                className={`swiper-slide flex-shrink-0${hasGridGap ? ' gridgap' : ''}`}
                style={{
                  width: `${100 / 7}%`,
                  transform: `translateY(${offsetPx}px)`,
                  transition: 'transform 0.45s cubic-bezier(.22,.9,.35,1)',
                }}
              >
                {group.map((entry) => {
                  const globalIdx = entries.indexOf(entry)
                  return (
                    <WPVideoCard
                      key={entry.id ?? globalIdx}
                      entry={entry}
                      index={globalIdx}
                      className="s22_col gridlist"
                      onClick={() => setPopupIndex(globalIdx)}
                    />
                  )
                })}
              </div>
            )
          })}
        </div>

        <button
          className="swiper-button-prev"
          onClick={() => setCurrentSlide(s => Math.max(0, s - 1))}
        />
        <button
          className="swiper-button-next"
          onClick={() => setCurrentSlide(s => Math.min(maxSlide, s + 1))}
        />
      </div>

      {/* Mobile slider */}
      <div className="s22_slider_wrapper">
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-300"
            style={{ transform: `translateX(-${currentSlide * 50}%)` }}
          >
            {entries.map((entry, idx) => (
              <div key={entry.id ?? idx} className="swiper-slide s22_col flex-shrink-0 w-1/2 px-2">
                <div className="s22_image">
                  <WPVideoCard
                    entry={entry}
                    index={idx}
                    className=""
                    onClick={() => setPopupIndex(idx)}
                  />
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={() => setCurrentSlide(s => Math.max(0, s - 1))}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >‹</button>
          <button
            onClick={() => setCurrentSlide(s => Math.min(entries.length - 2, s + 1))}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow z-10"
          >›</button>
        </div>
      </div>

      {popupIndex !== null && (
        <WPPopup
          entries={entries}
          currentIndex={popupIndex}
          onClose={() => setPopupIndex(null)}
          onNavigate={setPopupIndex}
        />
      )}
    </section>
  )
}
```

---

## 11. Component: WPLayout4 — Info Card Grid

**File: `components/wordpress-UI/WPLayout4.tsx`**

**Source to read first:** `s22_layout_master4()` in `view.php` + Slick carousel init block (`$('.s22_master4 .s22_row').slick(...)`) and `itemSizes` array in `assets/script.js`.

**What to port:**
- Slick config: `slidesToShow: 4, rows: 2` → 8 cards per page, replaced by `useState` pagination
- `itemSizes` array defines varying card heights per position — port verbatim as `ITEM_HEIGHTS`
- Name + profession rendered below each card (inside `.s22_info`) — from `view.php` output
- `carousel__nav nav4` positioned bottom-right via CSS — include class as-is

```tsx
'use client'

import { useState } from 'react'
import { GridEntry } from './types'
import WPVideoCard from './WPVideoCard'
import WPPopup from './WPPopup'

interface Props { entries: GridEntry[] }

// Ported from itemSizes array in assets/script.js
const ITEM_HEIGHTS = ['36vh', '34vh', '30vh', '40vh', '38vh', '32vh', '28vh', '42vh']

// Slick: slidesToShow: 4, rows: 2 → 8 per page
const PAGE_SIZE = 8

export default function WPLayout4({ entries }: Props) {
  const [page,       setPage]       = useState(0)
  const [popupIndex, setPopupIndex] = useState<number | null>(null)

  const title        = entries[0]?.s_title
  const description  = entries[0]?.s_cont
  const totalPages   = Math.ceil(entries.length / PAGE_SIZE)
  const pageEntries  = entries.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)

  return (
    <section className="s22_master4">
      <div className="sec_title">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {/* 4-col × 2-row grid */}
      <div className="s22_row">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 w-full">
          {pageEntries.map((entry, idx) => {
            const globalIdx = page * PAGE_SIZE + idx
            const height    = ITEM_HEIGHTS[idx % ITEM_HEIGHTS.length]
            return (
              <div
                key={entry.id ?? globalIdx}
                className="s22_col"
                onClick={() => setPopupIndex(globalIdx)}
              >
                <div
                  className="s22_image overflow-hidden rounded-xl"
                  style={{ height }}
                >
                  <WPVideoCard
                    entry={entry}
                    index={globalIdx}
                    className="w-full h-full"
                    onClick={() => setPopupIndex(globalIdx)}
                  />
                </div>
                {/* Name + profession — from s22_layout_master4() in view.php */}
                <div className="s22_info">
                  <span className="name">{entry.name}</span>
                  <span className="profession">{entry.profession}</span>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Pagination nav — nav4 class positions bottom-right via CSS */}
      <div className="carousel__nav nav4 relative">
        <button
          className={`prev${page === 0 ? ' is-disabled' : ''}`}
          onClick={() => setPage(p => Math.max(0, p - 1))}
          disabled={page === 0}
        >←</button>
        <button
          className={`next${page >= totalPages - 1 ? ' is-disabled' : ''}`}
          onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
          disabled={page >= totalPages - 1}
        >→</button>
      </div>

      {popupIndex !== null && (
        <WPPopup
          entries={entries}
          currentIndex={popupIndex}
          onClose={() => setPopupIndex(null)}
          onNavigate={setPopupIndex}
        />
      )}
    </section>
  )
}
```

---

## 12. Component: WPPopup — Detail Modal

**File: `components/wordpress-UI/WPPopup.tsx`**

**Source to read first:** `updatePopupFromIndex()` + all click handlers (open, close, prev, next) in `assets/script.js` + `.s22_popup`, `.s22_popup.show`, `.button_row` in `assets/style.css`.

**What to port:**
- `addClass('show')` / `removeClass('show')` on `.s22_popup` → `visible` state + conditional class
- `translateY(30px)` → `translateY(0)` CSS transition on open → inline style controlled by state
- `popupVideo.attr('src', video).show().get(0).play()` → `videoRef.current.load()` + `play()`
- `popupImg.hide()` / `popupImg.show()` → conditional render based on `entry.video_url`
- `document.querySelector('.cont').scrollTop = 0` on navigation → `contentRef` scroll reset
- `style` field split on `|` to render badge list
- Prev/next navigation wraps around using modulo

```tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { GridEntry } from './types'

interface Props {
  entries: GridEntry[]
  currentIndex: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export default function WPPopup({ entries, currentIndex, onClose, onNavigate }: Props) {
  const [visible,        setVisible]        = useState(false)
  const [contentVisible, setContentVisible] = useState(false)
  const videoRef   = useRef<HTMLVideoElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const entry      = entries[currentIndex]
  const total      = entries.length
  const prevIndex  = (currentIndex - 1 + total) % total
  const nextIndex  = (currentIndex + 1) % total
  const prevEntry  = entries[prevIndex]
  const nextEntry  = entries[nextIndex]
  // "Yoga|Pilates|Mindfulness" → ["Yoga", "Pilates", "Mindfulness"]
  const styleItems = entry?.style ? entry.style.split('|').filter(Boolean) : []

  // Animate in on mount — mimics jQuery addClass('show') + CSS transition
  useEffect(() => {
    const t1 = setTimeout(() => setVisible(true), 10)
    const t2 = setTimeout(() => setContentVisible(true), 30)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  // Re-animate content on navigation
  useEffect(() => {
    setContentVisible(false)
    const t = setTimeout(() => setContentVisible(true), 50)
    return () => clearTimeout(t)
  }, [currentIndex])

  // Reload + play video on card change — matches popupVideo.attr('src', video).get(0).play()
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load()
      if (entry?.video_url) videoRef.current.play().catch(() => {})
    }
  }, [currentIndex])

  const handleClose = () => {
    setVisible(false)
    setContentVisible(false)
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0 }
    // Wait for CSS fade-out before unmounting
    setTimeout(onClose, 400)
  }

  const handleNavigate = (idx: number) => {
    if (videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0 }
    // Reset scroll — matches document.querySelector('.cont').scrollTop = 0
    if (contentRef.current) {
      const cont = contentRef.current.querySelector('.cont')
      if (cont) cont.scrollTop = 0
    }
    onNavigate(idx)
  }

  if (!entry) return null

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/40 z-[9998]"
        style={{ opacity: visible ? 1 : 0, transition: 'opacity 0.4s ease' }}
        onClick={handleClose}
      />

      {/* Popup panel — .s22_popup + .show toggles CSS visibility/transform */}
      <section
        className={`s22_popup${visible ? ' show' : ''}`}
        role="dialog"
        aria-modal="true"
      >
        {/* Close button — .colose class from source CSS */}
        <button className="colose" onClick={handleClose} aria-label="Close">✕</button>

        <div
          ref={contentRef}
          className="s22_popup_row s22_popup_content"
          style={{
            opacity:    contentVisible ? 1 : 0,
            transform:  contentVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'all 0.4s ease',
          }}
        >
          {/* Left: Media column */}
          <div className="s22_popup_col s22_popup_col_img">
            {entry.video_url ? (
              // video exists → show video, hide image
              <video
                ref={videoRef}
                className="video"
                src={entry.video_url}
                autoPlay
                muted
                playsInline
                controls
              />
            ) : (
              // no video → show image
              <img src={entry.image_url} alt={entry.name} />
            )}
          </div>

          {/* Right: Info column */}
          <div className="s22_popup_col all_cont">
            <h4>{entry.name}</h4>
            <p className="prof">{entry.profession}</p>
            <p className="cont">{entry.content}</p>
            {styleItems.length > 0 && (
              <div className="styles">
                {styleItems.map((s, i) => (
                  <div key={i}>{s}</div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Prev/next navigation */}
        <div className="s22_popup_row button_row">
          <button className="nav-btn prev" onClick={() => handleNavigate(prevIndex)}>
            ← <span>Meet </span>
            <span className="p_name">{prevEntry?.name?.split(' ')[0]}</span>
          </button>
          <button className="nav-btn next" onClick={() => handleNavigate(nextIndex)}>
            <span>Meet </span>
            <span className="n_name">{nextEntry?.name?.split(' ')[0]}</span> →
          </button>
        </div>
      </section>
    </>
  )
}
```

---

## 13. Component: WPVideoCard — Hover Video Card

**File: `components/wordpress-UI/WPVideoCard.tsx`**

**Source to read first:** The hover video block in `assets/script.js` — specifically the `mouseenter` and `mouseleave` handlers attached to `.popvideo` and `.s22_image` elements.

**What to port:**
- `mouseenter` → `video.fadeIn(300)` + `img.fadeOut(300)` + `video.play()` → `isHovered` state + CSS `opacity` transition
- `mouseleave` → `video.fadeOut(300)` + `img.fadeIn(300)` + `video.pause()` + `currentTime = 0` → reset state + `videoRef` pause
- Card `data-*` attributes from the PHP output are used by the JS popup — in React these become props on `WPPopup`, so the attributes are kept on the card element only for reference

```tsx
'use client'

import { useRef, useState } from 'react'
import { GridEntry } from './types'

interface Props {
  entry: GridEntry
  index: number
  className?: string
  dataActive?: boolean
  onClick?: () => void
}

export default function WPVideoCard({
  entry,
  index,
  className = '',
  dataActive,
  onClick,
}: Props) {
  const videoRef                  = useRef<HTMLVideoElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  // mouseenter — matches: video.fadeIn(300); video.get(0).play()
  const handleMouseEnter = () => {
    if (!entry.video_url) return
    setIsHovered(true)
    if (videoRef.current) {
      videoRef.current.style.display = 'block'
      videoRef.current.play().catch(() => {})
    }
  }

  // mouseleave — matches: video.fadeOut(300); video.get(0).pause(); currentTime = 0
  const handleMouseLeave = () => {
    setIsHovered(false)
    if (videoRef.current) {
      videoRef.current.pause()
      videoRef.current.currentTime = 0
      videoRef.current.style.display = 'none'
    }
  }

  return (
    <div
      className={className}
      data-index={index}
      data-name={entry.name}
      data-cont={entry.content}
      data-style={entry.style}
      data-prof={entry.profession}
      data-video={entry.video_url}
      data-active={dataActive ? 'true' : undefined}
      style={{ position: 'relative', overflow: 'hidden' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      {/* Image — fades out on hover when video is present */}
      <img
        src={entry.image_url || '/wordpress-ui/images/placeholder.jpg'}
        alt={entry.name}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          objectFit: 'cover',
          opacity: isHovered && entry.video_url ? 0 : 1,
          transition: 'opacity 0.3s ease',
          position: 'relative',
          zIndex: 2,
        }}
      />

      {/* Video — hidden by default, fades in on hover */}
      {entry.video_url && (
        <video
          ref={videoRef}
          src={entry.video_url}
          muted
          loop
          playsInline
          preload="auto"
          style={{
            display: 'none',
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
            zIndex: 999,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
          }}
        />
      )}
    </div>
  )
}
```

---

## 14. Page: app/(main)/wordpress-UI/page.tsx

**File: `app/(main)/wordpress-UI/page.tsx`**

Handles two query params:
- `?embed=1` — strips admin chrome when loaded in WordPress iframe (Architecture Guide §5)
- `?layout=1|2|3|4` — layout switcher for preview in Super Admin

```tsx
import { Suspense } from 'react'
import WPLayout from '@/components/wordpress-UI'
import { MOCK_LAYOUT1_ENTRIES } from '@/components/wordpress-UI/mockData'

interface PageProps {
  searchParams: { embed?: string; layout?: string }
}

export default function WordPressUIPage({ searchParams }: PageProps) {
  const isEmbed     = searchParams.embed === '1'
  const layoutParam = (parseInt(searchParams.layout ?? '1') || 1) as 1 | 2 | 3 | 4

  // Replace with Supabase query when ready (see Section 17)
  const entries = MOCK_LAYOUT1_ENTRIES.map(e => ({ ...e, layout: layoutParam }))

  return (
    <div className={isEmbed ? '' : 'px-6 py-8'}>
      {!isEmbed && (
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">WordPress UI Preview</h1>
          <p className="text-gray-500 text-sm mt-1">
            Preview the S22 Grid Video plugin UI as it appears on the WordPress frontend.
          </p>
          <div className="flex gap-2 mt-4">
            {([1, 2, 3, 4] as const).map(l => (
              <a
                key={l}
                href={`?layout=${l}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                  layoutParam === l
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-600 border-gray-300 hover:border-blue-400'
                }`}
              >
                Layout {l}
              </a>
            ))}
          </div>
        </div>
      )}

      <Suspense fallback={<div className="text-gray-400">Loading grid…</div>}>
        <WPLayout entries={entries} />
      </Suspense>
    </div>
  )
}
```

---

## 15. Mock Data for Development

**File: `components/wordpress-UI/mockData.ts`**

Use this data while building. Replace with the Supabase query described in Section 17 when ready. Images use Unsplash URLs — swap for real assets in production.

```typescript
import { GridEntry } from './types'

export const MOCK_LAYOUT1_ENTRIES: GridEntry[] = [
  {
    id: '1', foring_id: 'grid-001', layout: 1,
    s_title: 'Meet Our Team',
    s_cont: 'World-class professionals dedicated to helping you achieve your goals.',
    name: 'Sarah Johnson', profession: 'Yoga Instructor',
    content: 'Sarah has been practicing yoga for over 15 years and specializes in Vinyasa and Hatha styles. She believes in the transformative power of breath and movement.',
    style: 'Yoga|Vinyasa|Hatha|Mindfulness',
    image_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop',
    video_url: '', c_order: 1,
  },
  {
    id: '2', foring_id: 'grid-001', layout: 1,
    s_title: 'Meet Our Team',
    s_cont: 'World-class professionals dedicated to helping you achieve your goals.',
    name: 'Marcus Rivera', profession: 'Personal Trainer',
    content: 'Marcus specializes in strength conditioning and athletic performance. With a background in professional sports, he brings elite-level coaching to everyday clients.',
    style: 'Strength|Conditioning|HIIT|Sports',
    image_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop',
    video_url: '', c_order: 2,
  },
  {
    id: '3', foring_id: 'grid-001', layout: 1,
    s_title: 'Meet Our Team',
    s_cont: 'World-class professionals dedicated to helping you achieve your goals.',
    name: 'Priya Nair', profession: 'Pilates Coach',
    content: 'Priya is a certified Pilates instructor with deep expertise in rehabilitation and core strengthening. She tailors programs for all fitness levels.',
    style: 'Pilates|Rehabilitation|Core|Flexibility',
    image_url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400&h=600&fit=crop',
    video_url: '', c_order: 3,
  },
  {
    id: '4', foring_id: 'grid-001', layout: 1,
    s_title: 'Meet Our Team',
    s_cont: 'World-class professionals dedicated to helping you achieve your goals.',
    name: 'James Okafor', profession: 'Nutritionist',
    content: 'James combines evidence-based nutrition science with practical meal planning. His holistic approach addresses both physical and mental wellbeing.',
    style: 'Nutrition|Meal Planning|Wellness|Diet',
    image_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=600&fit=crop',
    video_url: '', c_order: 4,
  },
  {
    id: '5', foring_id: 'grid-001', layout: 1,
    s_title: 'Meet Our Team',
    s_cont: 'World-class professionals dedicated to helping you achieve your goals.',
    name: 'Elena Vasquez', profession: 'Meditation Guide',
    content: 'Elena has studied meditation traditions from across the world. She leads group and individual sessions focused on stress reduction and inner calm.',
    style: 'Meditation|Mindfulness|Breathwork|Stress',
    image_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=400&h=600&fit=crop',
    video_url: '', c_order: 5,
  },
  {
    id: '6', foring_id: 'grid-001', layout: 1,
    s_title: 'Meet Our Team',
    s_cont: 'World-class professionals dedicated to helping you achieve your goals.',
    name: 'David Kim', profession: 'Dance Therapist',
    content: 'David uses movement and dance as a therapeutic tool for emotional expression and physical rehabilitation. His sessions are joyful, energetic, and deeply healing.',
    style: 'Dance|Therapy|Movement|Expression',
    image_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=600&fit=crop',
    video_url: '', c_order: 6,
  },
]
```

---

## 16. Package Dependencies

No extra npm packages are required. All third-party libraries from the original WordPress plugin are replaced with native React patterns:

| Feature | WordPress Original | Next.js Replacement |
|---------|-------------------|---------------------|
| Card slider (Layout 1, 3) | `swiper@11` CDN | Native CSS `transform` + `useState` |
| Card slider (Layout 4) | `slick-carousel@1.8.1` CDN | CSS grid + pagination state |
| jQuery `.fadeIn()` / `.fadeOut()` | jQuery CDN | CSS `opacity` transition via React state |
| Popup DOM manipulation | `$(body).append(...)` jQuery | React conditional render |
| Click handlers | `$(document).on('click', ...)` | React `onClick` props |
| Font Awesome icons | FA CDN | Use `lucide-react` or add FA CDN link to `app/layout.tsx` |
| Google Fonts | `wp_enqueue_style` | `<link>` tag in `app/layout.tsx` `<head>` |

---

## 17. Supabase Integration

When you are ready to replace mock data with real data, update `app/(main)/wordpress-UI/page.tsx` to query Supabase directly:

```typescript
// app/(main)/wordpress-UI/page.tsx
import { createClient } from '@/lib/supabase/server'

const supabase = createClient()
const { data: entries, error } = await supabase
  .from('s22_grid_data')
  .select('*')
  .eq('foring_id', foringId)
  .order('c_order', { ascending: true })

if (error || !entries) {
  // handle error state
}
```

> The WordPress DB stores `image_id` and `video_id` as WordPress attachment IDs.
> Supabase stores resolved `image_url` and `video_url` directly — use as-is, no resolution step needed.

### What Is NOT Converted Here

These source files are handled separately in `components/plugin/` per the Architecture Guide:

| GitHub Source File | Next.js Destination |
|---|---|
| `admin.php` (listing + add/edit form + license page) | `components/plugin/LicenseTable.tsx` + admin pages |
| `license.php` (cron + `s22_is_licensed()`) | `app/api/license/validate/route.ts` |
| `activation.php` (DB table creation) | Supabase SQL files (Architecture Guide §7) |
| `function.php` (plugin bootstrap, enqueue) | Not needed — Next.js handles asset loading |
| `assets/admin.css` | `components/plugin/` styles |
| `assets/admin.js` (media uploader, add/remove person) | `components/plugin/` React state |

---

*Conversion guide v3.0 | Source: [github.com/karthikajagadeesan/test-wordpress](https://github.com/karthikajagadeesan/test-wordpress) | Target: superadmin-project `wordpress-UI` section*