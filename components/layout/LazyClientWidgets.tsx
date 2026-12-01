'use client'

/**
 * Lazy-loaded client-only widgets that have zero effect on FCP/LCP.
 * Grouped in a single 'use client' file so `ssr: false` is valid here,
 * which splits each into its own chunk and defers JS parse + execution
 * until after hydration, cutting TBT significantly.
 */

import dynamic from 'next/dynamic'

const CursorTrail = dynamic(() => import('@/components/ui/CursorTrail'), { ssr: false })
const PresencePing = dynamic(() => import('@/components/ui/PresencePing'), { ssr: false })
const CookieConsent = dynamic(() => import('@/components/ui/CookieConsent'), { ssr: false })
const Mascot = dynamic(() => import('@/components/ui/Mascot'), { ssr: false })

export default function LazyClientWidgets() {
  return (
    <>
      <CursorTrail />
      <PresencePing />
      <Mascot />
      <CookieConsent />
    </>
  )
}
