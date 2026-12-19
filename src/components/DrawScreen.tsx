import Button from './Button'
import RevealCard from './RevealCard'
import { supabase } from '../lib/supabase'
import { useAssignment } from '../hooks/useAssignment'

type DrawScreenProps = {
  email?: string
  notListedMessage?: string
}

export default function DrawScreen({
  email,
  notListedMessage = "This Google account isn't on the list. Sign in with the account the organizer registered.",
}: DrawScreenProps) {
  const { assignment, loading, error } = useAssignment()

  function signOut() {
    supabase.auth.signOut()
  }

  return (
    <main className="card">
      <header className="card-header">
        <span className="muted">{email}</span>
        <Button variant="ghost" size="sm" onClick={signOut}>
          Sign out
        </Button>
      </header>
      {loading && <span className="spinner spinner-lg" />}
      {assignment && <RevealCard name={assignment.name} receiver={assignment.receiver} />}
      {!loading && !assignment && !error && <p className="muted">{notListedMessage}</p>}
      {error && <p className="error">{error}</p>}
    </main>
  )
}
