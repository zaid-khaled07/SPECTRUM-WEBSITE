import { createContext, useContext, useMemo } from 'react'
import type { ReactNode } from 'react'
import { createDefaultContent } from '../data/defaults'
import type { SiteContent } from '../types'

const ContentContext = createContext<SiteContent | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const content = useMemo(() => createDefaultContent(), [])

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}

export function useContent() {
  const content = useContext(ContentContext)
  if (!content) {
    throw new Error('useContent must be used inside ContentProvider')
  }
  return { content }
}
