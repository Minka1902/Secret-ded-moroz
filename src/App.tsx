import DrawScreen from './components/DrawScreen'
import SignInScreen from './components/SignInScreen'
import { useGoogleSignIn } from './hooks/useGoogleSignIn'

export default function App() {
  const { credential, ready, error, renderButton, signOut } = useGoogleSignIn()

  return credential ? (
    <DrawScreen key={credential} credential={credential} onSignOut={signOut} />
  ) : (
    <SignInScreen ready={ready} error={error} renderButton={renderButton} />
  )
}
