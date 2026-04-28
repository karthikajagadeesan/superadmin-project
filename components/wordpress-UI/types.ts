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
