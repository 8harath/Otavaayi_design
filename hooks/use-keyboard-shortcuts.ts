"use client"

import { useEffect } from "react"

interface KeyboardShortcutConfig {
  key: string
  callback: () => void
  ctrlKey?: boolean
  shiftKey?: boolean
  metaKey?: boolean
}

/**
 * Custom hook for keyboard shortcuts
 * Supports common shortcuts like J/K navigation, ESC to close, etc.
 */
export function useKeyboardShortcuts(shortcuts: KeyboardShortcutConfig[]) {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger shortcuts when user is typing in an input
      const target = event.target as HTMLElement
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return
      }

      shortcuts.forEach((shortcut) => {
        const keyMatches = event.key.toLowerCase() === shortcut.key.toLowerCase()
        const ctrlMatches = shortcut.ctrlKey ? event.ctrlKey : !event.ctrlKey
        const shiftMatches = shortcut.shiftKey ? event.shiftKey : !event.shiftKey
        const metaMatches = shortcut.metaKey ? event.metaKey : !event.metaKey

        if (keyMatches && ctrlMatches && shiftMatches && metaMatches) {
          event.preventDefault()
          shortcut.callback()
        }
      })
    }

    window.addEventListener("keydown", handleKeyPress)

    return () => {
      window.removeEventListener("keydown", handleKeyPress)
    }
  }, [shortcuts])
}
