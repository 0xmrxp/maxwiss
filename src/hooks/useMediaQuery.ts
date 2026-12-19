/**
 * Media query hook.
 *
 * Components use this hook only when behavior must change with viewport size.
 * Layout alone should remain in CSS.
 */
import { useCallback, useSyncExternalStore } from 'react'

/**
 * Subscribe to a CSS media query.
 *
 * useSyncExternalStore keeps React synchronized with the browser viewport
 * without an effect driven state update.
 */
export function useMediaQuery(query: string): boolean {
  /**
   * Subscribe to media query changes.
   *
   * The callback identity changes only when the query string changes.
   */
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      // A single media query list instance owns the browser subscription.
      const mediaQueryList = window.matchMedia(query)

      // Browser change events notify React through the store callback.
      mediaQueryList.addEventListener('change', onStoreChange)

      // Cleanup removes the exact listener added above.
      return () => {
        mediaQueryList.removeEventListener('change', onStoreChange)
      }
    },
    [query],
  )

  /**
   * Read the current media query result.
   *
   * The snapshot is a boolean, so React can compare it safely.
   */
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query])

  /**
   * Read the server snapshot.
   *
   * MAXWISS is static, but a false default keeps the hook safe if reused in a
   * server rendered project.
   */
  const getServerSnapshot = useCallback(() => false, [])

  // Return the current match state to the calling component.
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
