import DrawScreen from './components/DrawScreen'
import SignInScreen from './components/SignInScreen'
import { useSession } from './hooks/useSession'

export default function App() {
  const { session, loading } = useSession()

  if (loading) return <span className="spinner spinner-lg" />

  return session ? <DrawScreen key={session.user.id} email={session.user.email} /> : <SignInScreen />
}
