import Button from './Button'
import RevealCard from './RevealCard'
import { useAssignment } from '../hooks/useAssignment'

type DrawScreenProps = {
  credential: string
  onSignOut: () => void
  notListedMessage?: string
}

export default function DrawScreen({
  credential,
  onSignOut,
  notListedMessage = "This Google account isn't on the list. Sign in with the account the organizer registered.",
}: DrawScreenProps) {
  const { result, error, loading } = useAssignment(credential)

  return (
    <main className="card">
      <header className="card-header">
        <span className="muted">{result?.email}</span>
        <Button variant="ghost" size="sm" onClick={onSignOut}>
          Sign out
        </Button>
      </header>
      {loading && <span className="spinner spinner-lg" />}
      {result?.name && result.receiver && <RevealCard name={result.name} receiver={result.receiver} />}
      {result && !result.name && <p className="muted">{notListedMessage}</p>}
      {error && <p className="error">{error}</p>}
    </main>
  )
}
