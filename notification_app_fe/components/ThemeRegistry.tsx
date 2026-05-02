'use client'

import { useState } from 'react'
import createCache, { type EmotionCache } from '@emotion/cache'
import { useServerInsertedHTML } from 'next/navigation'
import { CacheProvider } from '@emotion/react'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '../lib/theme'

function createEmotionCache() {
  let insertedNames: string[] = []

  const cache = createCache({ key: 'mui' })
  cache.compat = true

  const originalInsert = cache.insert.bind(cache)
  type InsertArgs = Parameters<typeof cache.insert>
  cache.insert = (...args: InsertArgs) => {
    const serialized = args[1]
    if (serialized?.name && cache.inserted[serialized.name] === undefined) {
      insertedNames.push(serialized.name)
    }
    return originalInsert(...args)
  }

  function flushNames() {
    const prev = insertedNames
    insertedNames = []
    return prev
  }

  return { cache, flushNames }
}

export default function ThemeRegistry({ children }: { children: React.ReactNode }) {
  const [{ cache, flushNames }] = useState(createEmotionCache)

  useServerInsertedHTML(() => {
    const names = flushNames()
    if (!names.length) return null

    let styles = ''
    for (const name of names) {
      const inserted = (cache as EmotionCache & { inserted: Record<string, string> }).inserted[name]
      if (inserted) styles += inserted
    }

    if (!styles) return null

    return (
      <style
        data-emotion={`${cache.key} ${names.join(' ')}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    )
  })

  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </CacheProvider>
  )
}
