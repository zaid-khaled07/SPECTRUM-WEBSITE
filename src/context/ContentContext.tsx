import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { createDefaultContent } from '../data/defaults'
import type { SiteContent } from '../types'

interface ContentContextValue {
  content: SiteContent
  saveContent: (next: SiteContent) => SiteContent
  resetContent: () => SiteContent
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(() => createDefaultContent())

  const saveContent = useCallback((next: SiteContent) => {
    const stamped: SiteContent = {
      ...next,
      version: 1,
      updatedAt: new Date().toISOString(),
    }
    setContent(stamped)
    return stamped
  }, [])

  const resetContent = useCallback(() => {
    const fresh: SiteContent = {
      ...createDefaultContent(),
      updatedAt: new Date().toISOString(),
    }
    setContent(fresh)
    return fresh
  }, [])

  const value = useMemo(
    () => ({ content, saveContent, resetContent }),
    [content, saveContent, resetContent],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const context = useContext(ContentContext)
  if (!context) {
    throw new Error('useContent must be used inside ContentProvider')
  }
  return context
}
