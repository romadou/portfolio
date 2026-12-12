import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string
          execution: 'execute'
          callback: (token: string) => void
          'error-callback': () => void
        },
      ) => string
      execute: (widgetId: string) => void
      reset: (widgetId: string) => void
      remove: (widgetId: string) => void
    }
  }
}

export interface TurnstileHandle {
  execute: () => Promise<string>
  reset: () => void
}

interface TurnstileWidgetProps {
  ref?: Ref<TurnstileHandle>
  siteKey: string
}

const SCRIPT_ID = 'cf-turnstile-script'
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve()

  return new Promise((resolve, reject) => {
    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null
    if (!script) {
      script = document.createElement('script')
      script.id = SCRIPT_ID
      script.src = SCRIPT_SRC
      script.async = true
      script.defer = true
      document.head.appendChild(script)
    }
    script.addEventListener('load', () => resolve(), { once: true })
    script.addEventListener('error', () => reject(new Error('Failed to load Turnstile')), {
      once: true,
    })
  })
}

export default function TurnstileWidget({ ref, siteKey }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const widgetIdRef = useRef<string | null>(null)
  const pendingRef = useRef<{
    resolve: (token: string) => void
    reject: (error: Error) => void
  } | null>(null)

  useEffect(() => {
    let active = true

    loadTurnstileScript()
      .then(() => {
        if (!active || !containerRef.current || !window.turnstile) return
        widgetIdRef.current = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          execution: 'execute',
          callback: (token) => {
            pendingRef.current?.resolve(token)
            pendingRef.current = null
          },
          'error-callback': () => {
            pendingRef.current?.reject(new Error('Turnstile verification failed'))
            pendingRef.current = null
          },
        })
      })
      .catch(() => {})

    return () => {
      active = false
      pendingRef.current = null
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current)
        widgetIdRef.current = null
      }
    }
  }, [siteKey])

  useImperativeHandle(
    ref,
    () => ({
      execute: () => {
        if (!widgetIdRef.current || !window.turnstile) {
          return Promise.reject(new Error('Turnstile is not ready'))
        }
        return new Promise<string>((resolve, reject) => {
          pendingRef.current = { resolve, reject }
          window.turnstile!.execute(widgetIdRef.current!)
        })
      },
      reset: () => {
        if (widgetIdRef.current && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current)
        }
      },
    }),
    [],
  )

  return <div ref={containerRef} />
}
