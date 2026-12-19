import { useEffect, useState } from 'react'

const CLIENT_ID: string | undefined = import.meta.env.GOOGLE_CLIENT_ID
const SCRIPT_SRC = 'https://accounts.google.com/gsi/client'

type ButtonOptions = Partial<google.accounts.id.GsiButtonConfiguration>

function loadScript() {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Could not load Google sign-in'))
    document.head.append(script)
  })
}

export function useGoogleSignIn() {
  const [credential, setCredential] = useState<string | null>(null)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(CLIENT_ID ? null : 'Google sign-in is not configured yet')

  function renderButton(element: HTMLElement, options: ButtonOptions = {}) {
    google.accounts.id.renderButton(element, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      shape: 'pill',
      text: 'signin_with',
      ...options,
    })
  }

  function signOut() {
    google.accounts.id.disableAutoSelect()
    setCredential(null)
  }

  useEffect(() => {
    if (!CLIENT_ID) return
    loadScript()
      .then(() => {
        google.accounts.id.initialize({
          client_id: CLIENT_ID,
          callback: response => setCredential(response.credential),
          auto_select: true,
        })
        google.accounts.id.prompt()
        setReady(true)
      })
      .catch((e: Error) => setError(e.message))
  }, [])

  return { credential, ready, error, renderButton, signOut }
}
