import { useState } from 'react'
import Button from './Button'
import GoogleIcon from './GoogleIcon'
import { supabase } from '../lib/supabase'

type SignInScreenProps = {
  title?: string
  subtitle?: string
  buttonLabel?: string
}

export default function SignInScreen({
  title = 'Secret Ded Moroz',
  subtitle = 'Sign in to find out who you are giving a gift to',
  buttonLabel = 'Sign in with Google',
}: SignInScreenProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function signIn() {
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + window.location.pathname },
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  return (
    <main className="card">
      <h1>{title}</h1>
      <p className="muted">{subtitle}</p>
      <Button variant="secondary" size="lg" fullWidth loading={loading} icon={<GoogleIcon />} onClick={signIn}>
        {buttonLabel}
      </Button>
      {error && <p className="error">{error}</p>}
    </main>
  )
}
