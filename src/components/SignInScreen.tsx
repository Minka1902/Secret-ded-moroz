import { useEffect, useRef } from 'react'

type SignInScreenProps = {
  ready: boolean
  error: string | null
  renderButton: (element: HTMLElement) => void
  title?: string
  subtitle?: string
}

export default function SignInScreen({
  ready,
  error,
  renderButton,
  title = 'Secret Ded Moroz',
  subtitle = 'Sign in to find out who you are giving a gift to',
}: SignInScreenProps) {
  const buttonRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ready && buttonRef.current) renderButton(buttonRef.current)
  }, [ready])

  return (
    <main className="card">
      <h1>{title}</h1>
      <p className="muted">{subtitle}</p>
      <div ref={buttonRef} className="google-button">
        {!ready && !error && <span className="spinner spinner-lg" />}
      </div>
      {error && <p className="error">{error}</p>}
    </main>
  )
}
